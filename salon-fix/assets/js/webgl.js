/* ══════════════════════════════════════════════════
   SALON FIX — WebGL hero (vanilla, no libraries)
   Liquid gold displacement + mouse ripple + grain
   Falls back silently if WebGL is unavailable.
   ══════════════════════════════════════════════════ */
window.SalonGL = (function(){
'use strict';

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos*0.5+0.5; gl_Position = vec4(aPos,0.,1.); }`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2  uRes;
uniform vec2  uImg;
uniform vec2  uMouse;
uniform float uTime;
uniform float uHover;
uniform float uScroll;
uniform float uReveal;

// hash / noise
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
}
float fbm(vec2 p){
  float v=0., a=.5;
  for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.02; a*=.5; }
  return v;
}

// cover-fit uv
vec2 coverUv(vec2 uv, vec2 res, vec2 img){
  float rs = res.x/res.y, ri = img.x/img.y;
  vec2 s = rs < ri ? vec2(ri/rs,1.) : vec2(1.,rs/ri);
  return (uv - .5) / s + .5;
}

void main(){
  vec2 uv = vUv;
  vec2 asp = vec2(uRes.x/uRes.y, 1.);

  // slow liquid flow
  float t = uTime*0.055;
  float n = fbm(uv*2.6 + vec2(t, -t*0.7));
  float n2 = fbm(uv*5.5 - vec2(t*1.4, t));

  // mouse ripple
  vec2 m = uMouse;
  float d = distance(uv*asp, m*asp);
  float ripple = smoothstep(0.42, 0.0, d) * uHover;
  float wave = sin(d*22.0 - uTime*2.2) * 0.012 * ripple;

  vec2 disp = vec2(
    (n - .5) * 0.028 + wave,
    (n2 - .5) * 0.022 + wave*0.8
  );
  disp *= (0.45 + uReveal*0.55);

  // parallax on scroll
  vec2 puv = uv + vec2(0.0, uScroll*0.09);
  vec2 iuv = coverUv(puv + disp, uRes, uImg);

  // chromatic separation driven by ripple
  float ca = 0.0022 + ripple*0.006;
  vec3 col;
  col.r = texture2D(uTex, iuv + vec2(ca, 0.)).r;
  col.g = texture2D(uTex, iuv).g;
  col.b = texture2D(uTex, iuv - vec2(ca, 0.)).b;

  // gold grade
  vec3 gold = vec3(1.0, 0.80, 0.48);
  float lum = dot(col, vec3(.299,.587,.114));
  col = mix(col, gold*lum*1.25, 0.28);
  col *= 0.92 + n*0.16;

  // gold shimmer veins
  float veins = smoothstep(0.66, 0.94, fbm(uv*3.2 + vec2(t*1.6, t*0.4)));
  col += gold * veins * 0.09;

  // ripple glow
  col += gold * ripple * 0.10;

  // vignette
  float vig = smoothstep(1.25, 0.25, length((uv-.5)*vec2(1.05,1.0))*1.55);
  col *= vig;

  // cinematic bottom fade
  col *= smoothstep(-0.15, 0.45, uv.y)*0.55 + 0.45;

  // grain
  float g = hash(uv*uRes.xy + uTime)*0.045 - 0.0225;
  col += g;

  // reveal wipe (bottom-up)
  float rev = smoothstep(uReveal*1.35 - 0.35, uReveal*1.35, uv.y + 0.0);
  col *= 1.0 - rev*0.0; // keep colour, alpha handles reveal

  gl_FragColor = vec4(col, 1.0);
}`;

function compile(gl, type, src){
  const s = gl.createShader(type);
  gl.shaderSource(s, src); gl.compileShader(s);
  if(!gl.getShaderParameter(s, gl.COMPILE_STATUS)){
    console.warn('[SalonGL]', gl.getShaderInfoLog(s)); return null;
  }
  return s;
}

function init(canvas, imgSrc){
  let gl;
  try{
    gl = canvas.getContext('webgl',{ alpha:false, antialias:false, powerPreference:'high-performance' })
      || canvas.getContext('experimental-webgl');
  }catch(e){ return null; }
  if(!gl) return null;

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if(!vs || !fs) return null;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog,'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = n => gl.getUniformLocation(prog, n);
  const u = {
    tex:U('uTex'), res:U('uRes'), img:U('uImg'), mouse:U('uMouse'),
    time:U('uTime'), hover:U('uHover'), scroll:U('uScroll'), reveal:U('uReveal')
  };

  // placeholder texture
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([12,11,10,255]));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  let imgSize = [1600,1000];
  const image = new Image();
  image.crossOrigin = 'anonymous';
  image.onload = () => {
    imgSize = [image.naturalWidth, image.naturalHeight];
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    state.loaded = true;
  };
  image.src = imgSrc;

  const state = {
    mouse:[0.5,0.5], target:[0.5,0.5], hover:0, hoverT:0,
    scroll:0, reveal:0, loaded:false, running:true, dead:false
  };

  const DPR = () => Math.min(window.devicePixelRatio||1, 1.75);
  function resize(){
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const d = DPR();
    canvas.width = Math.max(1, Math.floor(w*d));
    canvas.height = Math.max(1, Math.floor(h*d));
    gl.viewport(0,0,canvas.width,canvas.height);
  }
  resize();
  window.addEventListener('resize', resize, {passive:true});

  window.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    state.target[0] = (e.clientX - r.left)/r.width;
    state.target[1] = 1 - (e.clientY - r.top)/r.height;
    state.hoverT = (e.clientY < r.bottom && e.clientY > r.top) ? 1 : 0;
  }, {passive:true});

  let raf, t0 = performance.now();
  function frame(now){
    if(state.dead) return;
    const time = (now - t0)/1000;
    state.mouse[0] += (state.target[0]-state.mouse[0])*0.07;
    state.mouse[1] += (state.target[1]-state.mouse[1])*0.07;
    state.hover += (state.hoverT-state.hover)*0.05;

    gl.useProgram(prog);
    gl.uniform1i(u.tex, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform2f(u.img, imgSize[0], imgSize[1]);
    gl.uniform2f(u.mouse, state.mouse[0], state.mouse[1]);
    gl.uniform1f(u.time, time);
    gl.uniform1f(u.hover, state.hover);
    gl.uniform1f(u.scroll, state.scroll);
    gl.uniform1f(u.reveal, state.reveal);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  document.addEventListener('visibilitychange', ()=>{
    if(document.hidden){ cancelAnimationFrame(raf); }
    else { t0 = performance.now() - 1000; raf = requestAnimationFrame(frame); }
  });

  return {
    setScroll: v => { state.scroll = v; },
    setReveal: v => { state.reveal = v; },
    destroy(){ state.dead = true; cancelAnimationFrame(raf); }
  };
}

return { init };
})();
