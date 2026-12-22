// Distances are in metres. Each shot can play by itself or as part of a service.
export const durations=[2.25,3.25,3,3.75,3.75,3];
export function shot(stage,p=1,yaw=0,elev=0,aspect=16/9,small=false) {
  const t=Math.min(Math.max(p,0),1);
  const ease=t*t*(3-2*t), tau=Math.PI*2;
  const orbit=stage===0?.68+.18*ease:stage===1?.86-.27*ease:stage===2?.59+.26*ease:stage===5?.685+.45*(1-ease):.685;
  const h=stage===0?1.78+.57*ease:stage===1?2.35-.48*ease:stage===2?1.87+.83*ease:stage===5?1.78-.44*(1-ease):1.78;
  const az=orbit+yaw;
  const r=8.79+Math.min(1,Math.abs(yaw)*2)*(.11+Math.abs(Math.sin(az))*.67)+Math.max(0,Math.abs(Math.sin(az))-.64)*2.22;
  let eye=[-r*Math.sin(az),h+elev,-r*Math.cos(az)], target=[0,.54,0];
  let cx=small?.514:.694,cy=small?.503:.518, lens=Math.min(small?aspect*2.045:aspect*1.348,small?2.85:3.02);
  let job=[0,0,0,0],fx=[0,-.9,0,1],tool=[0,0,0,0];
  if(stage===0){job[0]=1;fx[3]=.29}
  if(stage===1){job=[1,t,0,0];fx[3]=.29}
  if(stage===2){job=[1,1,0,0];fx=[t,-.9,0,.29+t*.55]}
  if(stage===3||stage===4){
    const inside=stage===3;
    cx=small?.50:.662;cy=small?.446:.46;
    const a=inside?[.345,.34,-.145]:[-.24,.73,-1.62];
    const b=inside?[-.08-.085*ease,1.124-.105*ease,.10+.12*ease]:[-1.52-.17*ease,2.13-.23*ease,-2.91+.51*ease];
    const x=b[0]-a[0],z=b[2]-a[2];
    eye=[a[0]+x*Math.cos(yaw)+z*Math.sin(yaw),b[1]+elev*.21,a[2]+z*Math.cos(yaw)-x*Math.sin(yaw)];
    target=a;
    lens=(inside?1.13:1.56)*Math.min(1.16,small?aspect*.75:aspect*.60);
    if (inside) {
      const u=.35+.079*Math.sin(t*tau*2.5-.86),w=-.306+.358*t;
      tool=[u,.309+Math.max(0,-.028-w)*.287,w,1];
      job[3]=1;fx=[0,w+.041,0,0];
    } else {
      const u=-.255+.152*Math.sin(t*tau*2.5-.6),w=-1.854+.517*t,q=w+1.85;
      tool=[u,.679+.316*q-.105*q*q+(u+.25)*.064,w,2];
      job[2]=1;fx=[0,-.9,1,0];
    }
  }
  return {eye,target,lens,cx,cy,job,fx,tool,clock:t*durations[stage]};
}
