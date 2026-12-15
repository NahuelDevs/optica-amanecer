// Cristales en vivo sobre la portada: refractan la foto, separan los colores en el borde y la tiñen de amanecer.
// Si el equipo no tiene WebGL, queda la foto sola y no se pierde nada.
const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 res,c;uniform vec4 img;uniform float L,k;uniform sampler2D t;uniform vec3 fondo;
float caja(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;vec2 m=max(q,0.);return min(max(q.x,q.y),0.)+pow(pow(m.x,2.6)+pow(m.y,2.6),1./2.6)-r;}
float forma(vec2 p){vec2 b=vec2(.235,.17)*L;float s=sign(p.x);vec2 q=vec2(abs(p.x)-.262*L,p.y);q.x+=q.y*.1;
  float d=caja(q,b,.125*L),u=caja(p+vec2(0.,.055*L),vec2(.06,.013)*L,.012*L);float h=.02*L,w=max(h-abs(d-u),0.)/h;return min(d,u)-w*w*h*.25;}
vec3 foto(vec2 p){vec2 u=(p-img.xy)/img.zw;vec3 f=texture2D(t,clamp(u,0.,1.)).rgb;float m=smoothstep(0.,.3,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);return mix(fondo,f,mix(m,1.,k));}
vec3 alba(float l){vec3 a=vec3(.17,.03,.25),b=vec3(.85,.12,.36),d=vec3(1.,.47,.1),e=vec3(1.,.9,.62);
  return l<.22?mix(a,b,l/.22):l<.5?mix(b,d,(l-.22)/.28):mix(d,e,(l-.5)/.5);}
void main(){vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),q=p-c;float d=forma(q);
  if(d>1.5){gl_FragColor=vec4(0.);return;}
  vec2 e=vec2(1.5,0.);vec2 n=normalize(vec2(forma(q+e.xy)-forma(q-e.xy),forma(q+e.yx)-forma(q-e.yx))+1e-5);
  float g=1.-clamp(-d/(.085*L),0.,1.),f=g*g*g;
  vec2 o=-q*.1-n*f*.13*L;
  vec3 x=vec3(foto(p+o*.9).r,foto(p+o).g,foto(p+o*1.12).b);
  float l=dot(x,vec3(.34,.42,.24));l=smoothstep(.01,.62,l);l=mix(l,pow(l,.75),.5);
  vec3 col=mix(alba(l),x*1.4,.1);
  float luz=dot(n,normalize(vec2(-.55,-.83)));
  col+=vec3(1.,.93,.85)*(smoothstep(.72,1.,g)*(.1+.75*pow(max(luz,0.),3.)+.4*pow(max(-luz,0.),5.)));
  col+=vec3(1.,.8,.6)*.1*smoothstep(.06,0.,abs(fract((q.x+q.y*.6)/(.9*L)+.12)-.5)-.07);
  float a=smoothstep(1.2,-1.2,d);gl_FragColor=vec4(col*a,a);}`;

export function lente(hero) {
  const img = hero.querySelector("[data-portada]"), cv = document.createElement("canvas"), gl = cv.getContext("webgl", { premultipliedAlpha: true, antialias: false });
  if (!gl) return;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(pos); gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  const u = Object.fromEntries(["res", "c", "img", "L", "k", "fondo"].map(n => [n, gl.getUniformLocation(pr, n)]));
  gl.uniform3f(u.fondo, 16 / 255, 12 / 255, 50 / 255);

  const quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let W, H, D, x, y, dx, dy, libre = false, pend = 0, suave = .045;
  const descanso = () => { const m = matchMedia("(max-width:800px),(max-aspect-ratio:1/1)").matches; dx = W * (m ? .5 : .76); dy = H * (m ? .34 : .77) };
  const medir = () => {
    const r = hero.getBoundingClientRect(), i = img.getBoundingClientRect(), m = matchMedia("(max-width:800px),(max-aspect-ratio:1/1)").matches;
    W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D;
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(u.res, cv.width, cv.height);
    gl.uniform4f(u.img, (i.left - r.left) * D, (i.top - r.top) * D, i.width * D, i.height * D);
    gl.uniform1f(u.L, (m ? W * .74 : Math.min(W * .33, 560)) * D); gl.uniform1f(u.k, m ? 1 : 0);
    if (!libre) descanso();
    if (x === undefined || quieto) { x = quieto ? dx : -W * .2; y = dy }
    pintar();
  };
  const cuadro = () => {
    pend = 0; x += (dx - x) * suave; y += (dy - y) * suave;
    gl.uniform2f(u.c, x * D, y * D); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (Math.abs(dx - x) + Math.abs(dy - y) > .3) pintar();
  };
  const pintar = () => { pend ||= requestAnimationFrame(cuadro) };
  const seguir = e => { const r = hero.getBoundingClientRect(); libre = true; suave = quieto ? 1 : .13; dx = e.clientX - r.left; dy = e.clientY - r.top; pintar() };
  hero.addEventListener("pointermove", seguir); hero.addEventListener("pointerdown", seguir);
  hero.addEventListener("pointerleave", () => { libre = false; suave = quieto ? 1 : .05; descanso(); pintar() });
  cv.addEventListener("webglcontextlost", () => cv.remove());
  cv.className = "hero-c"; cv.setAttribute("aria-hidden", "true"); img.closest("picture").after(cv);
  new ResizeObserver(medir).observe(hero);
}
