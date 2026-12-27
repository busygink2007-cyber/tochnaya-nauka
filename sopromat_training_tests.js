const fs=require('fs'),vm=require('vm');
const ctx={console,Math,Number,String,Array,Object,JSON,RegExp,Error};ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
for(const f of ['engine.js','sopromat_diagrams.js','beam_general.js','catalog.js','reference.js','examples.js','solver_data.js','formula_solver.js','ai_solver.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx,{filename:f});
const AI=ctx.ScienceAI, BG=ctx.BeamGeneral;
const T=[
 ['benchmark canonical', AI.CHECK_TASK.statement, {RA:-1,RB:11,maxQ:7,maxM:16}],
 ['benchmark phrasing 2','Балка длиной 6 м, опоры А и В: A на левом конце, B в точке 4 м; справа консоль 2 м. q=3 кН/м на участке 0..4 м. В точке 2 м приложена сила 6 кН вверх. На правом конце сила 4 кН вниз. В точке 4 м приложен момент 8 кНм по часовой стрелке.',{RA:-1,RB:11,maxQ:7,maxM:16}],
 ['benchmark phrasing 3','Двухопорная балка с правой консолью L=6м, xB=4м. Распределенная нагрузка 3 кН/м от 0 до 4 м вниз. Сила 6 кН вверх при x=2м. Сила 4 кН вниз при x=6м. Момент 8 кН*м (по часовой) при x=4м.',{RA:-1,RB:11,maxQ:7,maxM:16}],
 ['benchmark phrasing 4','Схема: две опоры на расстоянии 4 м, общая длина балки 6 м (консоль справа). q = 3 кН/м на левом пролёте. В середине пролёта сила 6 кН вверх. На свободном конце 4 кН вниз. На правой опоре момент 8 кН·м по часовой стрелке.',{RA:-1,RB:11,maxQ:7,maxM:16}],
 ['benchmark compact','L = 6 м; опоры x=0, x=4; q=3 кН/м [0;4]; F=6 кН вверх x=2; F=4 кН вниз x=6; M=8 кН·м по часовой x=4',{RA:-1,RB:11,maxQ:7,maxM:16}],
 ['site example','Пример sopromatu.net: двухопорная балка 3a, моменты +2qa², сила qa вверх в a, q вниз на [a;2a], сила 2qa вниз в 2a',{RA:-5/6,RB:17/6,maxQ:17/6,maxM:2}],
 ['simple center','Балка на двух опорах длиной 4 м. Сосредоточенная сила 10 кН вниз в центре пролёта (x = 2 м). Постройте эпюры Q и M.',{RA:5,RB:5,maxQ:5,maxM:10}],
 ['cantilever udl','Заделка слева, длина балки 3 м. Распределённая нагрузка q = 2 кН/м вниз по всей длине от 0 до 3 м. Найдите реакции и эпюры Q, M.',{RA:6,maxQ:6,maxM:9}],
 ['two point loads','Двухопорная балка L = 5 м, опоры x = 0 и x = 5 м. Сила 4 кН вниз в точке x = 1 м. Сила 6 кН вниз в точке x = 4 м.',{RA:4.4,RB:5.6,maxQ:5.6,maxM:5.6}],
 ['newtons','Балка длина 4 м, опоры x=0 и x=4. Сосредоточенная сила 10000 Н вниз в точке x=2 м.',{RA:5000,RB:5000,maxQ:5000,maxM:10000}],
 ['counterclockwise moment','Двухопорная балка L = 4 м, опоры на x = 0 и x = 4 м. Внешний момент 6 кН·м против часовой стрелки в точке x = 4 м. Сила 2 кН вниз в центре (x=2 м).',{RA:2.5,RB:-0.5,maxQ:2.5,maxM:6}],
];
let pass=0;
T.forEach(([name,text,exp])=>{
  const r=AI.analyze(text);
  if(!r.ok){console.log('FAIL',name,'=> not solved');return;}
  const b=BG.analyze(r.inputs);
  const bad=Object.keys(exp).filter(k=>Math.abs(b[k]-exp[k])>0.02);
  if(bad.length){console.log('FAIL',name,'solver',r.solverId,'inputs',JSON.stringify(r.inputs),'bad',bad.map(k=>k+':'+b[k]+' vs '+exp[k]).join(', '));}
  else {pass++;console.log('OK  ',name,'|',r.solverId,'| RA='+b.RA.toFixed(3),'RB='+b.RB.toFixed(3),'Qmax='+b.maxQ.toFixed(3),'Mmax='+b.maxM.toFixed(3));}
});
console.log('TRAINING RESULT:',pass+'/'+T.length);
