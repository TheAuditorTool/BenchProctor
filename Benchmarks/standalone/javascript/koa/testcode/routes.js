const Koa = require('koa');
const Router = require('@koa/router');
const bodyParser = require('koa-bodyparser');
const benchmark_test_00001 = require('./benchmark_test_00001');
const { BenchmarkTest00009 } = require('./benchmark_test_00009');
const { BenchmarkTest00010 } = require('./benchmark_test_00010');
const { BenchmarkTest00013 } = require('./benchmark_test_00013');
const { BenchmarkTest00015 } = require('./benchmark_test_00015');
const benchmark_test_00018 = require('./benchmark_test_00018');
const benchmark_test_00020 = require('./benchmark_test_00020');
const benchmark_test_00022 = require('./benchmark_test_00022');
const benchmark_test_00023 = require('./benchmark_test_00023');
const { BenchmarkTest00024 } = require('./benchmark_test_00024');
const { BenchmarkTest00025 } = require('./benchmark_test_00025');
const benchmark_test_00027 = require('./benchmark_test_00027');
const benchmark_test_00028 = require('./benchmark_test_00028');
const benchmark_test_00030 = require('./benchmark_test_00030');
const { BenchmarkTest00033 } = require('./benchmark_test_00033');
const { BenchmarkTest00035 } = require('./benchmark_test_00035');
const benchmark_test_00036 = require('./benchmark_test_00036');
const benchmark_test_00038 = require('./benchmark_test_00038');
const benchmark_test_00043 = require('./benchmark_test_00043');
const benchmark_test_00047 = require('./benchmark_test_00047');
const benchmark_test_00050 = require('./benchmark_test_00050');
const { BenchmarkTest00052 } = require('./benchmark_test_00052');
const benchmark_test_00056 = require('./benchmark_test_00056');
const { BenchmarkTest00057 } = require('./benchmark_test_00057');
const benchmark_test_00059 = require('./benchmark_test_00059');
const benchmark_test_00060 = require('./benchmark_test_00060');
const benchmark_test_00061 = require('./benchmark_test_00061');
const { BenchmarkTest00063 } = require('./benchmark_test_00063');
const { BenchmarkTest00064 } = require('./benchmark_test_00064');
const { BenchmarkTest00065 } = require('./benchmark_test_00065');
const { BenchmarkTest00070 } = require('./benchmark_test_00070');
const { BenchmarkTest00071 } = require('./benchmark_test_00071');
const benchmark_test_00073 = require('./benchmark_test_00073');
const benchmark_test_00074 = require('./benchmark_test_00074');
const benchmark_test_00076 = require('./benchmark_test_00076');
const benchmark_test_00079 = require('./benchmark_test_00079');
const { BenchmarkTest00080 } = require('./benchmark_test_00080');
const { BenchmarkTest00082 } = require('./benchmark_test_00082');
const { BenchmarkTest00084 } = require('./benchmark_test_00084');
const { BenchmarkTest00087 } = require('./benchmark_test_00087');
const benchmark_test_00090 = require('./benchmark_test_00090');
const { BenchmarkTest00092 } = require('./benchmark_test_00092');
const { BenchmarkTest00093 } = require('./benchmark_test_00093');
const { BenchmarkTest00097 } = require('./benchmark_test_00097');
const { BenchmarkTest00099 } = require('./benchmark_test_00099');
const { BenchmarkTest00100 } = require('./benchmark_test_00100');
const { BenchmarkTest00104 } = require('./benchmark_test_00104');
const { BenchmarkTest00109 } = require('./benchmark_test_00109');
const { BenchmarkTest00112 } = require('./benchmark_test_00112');
const { BenchmarkTest00115 } = require('./benchmark_test_00115');
const benchmark_test_00117 = require('./benchmark_test_00117');
const { BenchmarkTest00119 } = require('./benchmark_test_00119');
const benchmark_test_00127 = require('./benchmark_test_00127');
const { BenchmarkTest00128 } = require('./benchmark_test_00128');
const benchmark_test_00129 = require('./benchmark_test_00129');
const benchmark_test_00135 = require('./benchmark_test_00135');
const { BenchmarkTest00136 } = require('./benchmark_test_00136');
const benchmark_test_00138 = require('./benchmark_test_00138');
const benchmark_test_00152 = require('./benchmark_test_00152');
const { BenchmarkTest00158 } = require('./benchmark_test_00158');
const benchmark_test_00161 = require('./benchmark_test_00161');
const benchmark_test_00163 = require('./benchmark_test_00163');
const { BenchmarkTest00165 } = require('./benchmark_test_00165');
const { BenchmarkTest00166 } = require('./benchmark_test_00166');
const benchmark_test_00167 = require('./benchmark_test_00167');
const benchmark_test_00168 = require('./benchmark_test_00168');
const { BenchmarkTest00171 } = require('./benchmark_test_00171');
const benchmark_test_00173 = require('./benchmark_test_00173');
const benchmark_test_00177 = require('./benchmark_test_00177');
const benchmark_test_00178 = require('./benchmark_test_00178');
const { BenchmarkTest00179 } = require('./benchmark_test_00179');
const benchmark_test_00180 = require('./benchmark_test_00180');
const benchmark_test_00183 = require('./benchmark_test_00183');
const benchmark_test_00184 = require('./benchmark_test_00184');
const { BenchmarkTest00185 } = require('./benchmark_test_00185');
const benchmark_test_00186 = require('./benchmark_test_00186');
const { BenchmarkTest00188 } = require('./benchmark_test_00188');
const { BenchmarkTest00189 } = require('./benchmark_test_00189');
const benchmark_test_00191 = require('./benchmark_test_00191');
const { BenchmarkTest00192 } = require('./benchmark_test_00192');
const benchmark_test_00195 = require('./benchmark_test_00195');
const benchmark_test_00197 = require('./benchmark_test_00197');
const benchmark_test_00201 = require('./benchmark_test_00201');
const { BenchmarkTest00205 } = require('./benchmark_test_00205');
const { BenchmarkTest00208 } = require('./benchmark_test_00208');
const benchmark_test_00209 = require('./benchmark_test_00209');
const { BenchmarkTest00211 } = require('./benchmark_test_00211');
const benchmark_test_00212 = require('./benchmark_test_00212');
const benchmark_test_00214 = require('./benchmark_test_00214');
const { BenchmarkTest00215 } = require('./benchmark_test_00215');
const { BenchmarkTest00218 } = require('./benchmark_test_00218');
const { BenchmarkTest00219 } = require('./benchmark_test_00219');
const benchmark_test_00220 = require('./benchmark_test_00220');
const { BenchmarkTest00221 } = require('./benchmark_test_00221');
const benchmark_test_00222 = require('./benchmark_test_00222');
const benchmark_test_00223 = require('./benchmark_test_00223');
const { BenchmarkTest00225 } = require('./benchmark_test_00225');
const { BenchmarkTest00227 } = require('./benchmark_test_00227');
const { BenchmarkTest00234 } = require('./benchmark_test_00234');
const { BenchmarkTest00235 } = require('./benchmark_test_00235');
const benchmark_test_00237 = require('./benchmark_test_00237');
const benchmark_test_00240 = require('./benchmark_test_00240');
const { BenchmarkTest00241 } = require('./benchmark_test_00241');
const benchmark_test_00248 = require('./benchmark_test_00248');
const benchmark_test_00250 = require('./benchmark_test_00250');
const { BenchmarkTest00252 } = require('./benchmark_test_00252');
const { BenchmarkTest00258 } = require('./benchmark_test_00258');
const benchmark_test_00261 = require('./benchmark_test_00261');
const { BenchmarkTest00263 } = require('./benchmark_test_00263');
const { BenchmarkTest00266 } = require('./benchmark_test_00266');
const { BenchmarkTest00271 } = require('./benchmark_test_00271');
const benchmark_test_00272 = require('./benchmark_test_00272');
const { BenchmarkTest00275 } = require('./benchmark_test_00275');
const { BenchmarkTest00276 } = require('./benchmark_test_00276');
const { BenchmarkTest00278 } = require('./benchmark_test_00278');
const { BenchmarkTest00282 } = require('./benchmark_test_00282');
const benchmark_test_00284 = require('./benchmark_test_00284');
const { BenchmarkTest00290 } = require('./benchmark_test_00290');
const benchmark_test_00293 = require('./benchmark_test_00293');
const benchmark_test_00294 = require('./benchmark_test_00294');
const benchmark_test_00299 = require('./benchmark_test_00299');
const benchmark_test_00301 = require('./benchmark_test_00301');
const { BenchmarkTest00304 } = require('./benchmark_test_00304');
const benchmark_test_00305 = require('./benchmark_test_00305');
const { BenchmarkTest00308 } = require('./benchmark_test_00308');
const benchmark_test_00309 = require('./benchmark_test_00309');
const benchmark_test_00316 = require('./benchmark_test_00316');
const benchmark_test_00318 = require('./benchmark_test_00318');
const benchmark_test_00321 = require('./benchmark_test_00321');
const { BenchmarkTest00323 } = require('./benchmark_test_00323');
const benchmark_test_00324 = require('./benchmark_test_00324');
const benchmark_test_00326 = require('./benchmark_test_00326');
const { BenchmarkTest00330 } = require('./benchmark_test_00330');
const { BenchmarkTest00332 } = require('./benchmark_test_00332');
const benchmark_test_00333 = require('./benchmark_test_00333');
const benchmark_test_00335 = require('./benchmark_test_00335');
const { BenchmarkTest00338 } = require('./benchmark_test_00338');
const { BenchmarkTest00339 } = require('./benchmark_test_00339');
const { BenchmarkTest00345 } = require('./benchmark_test_00345');
const benchmark_test_00348 = require('./benchmark_test_00348');
const benchmark_test_00349 = require('./benchmark_test_00349');
const { BenchmarkTest00353 } = require('./benchmark_test_00353');
const benchmark_test_00355 = require('./benchmark_test_00355');
const { BenchmarkTest00358 } = require('./benchmark_test_00358');
const app = new Koa();
app.use(bodyParser({ enableTypes: ['json', 'form', 'text'], extendTypes: { text: ['application/xml', 'text/xml'] } }));
const router = new Router();
app.use(async (ctx, next) => {
  await next();
  ctx.set('X-Content-Type-Options', 'nosniff');
});
router.post('/BenchmarkTest00001/:id', benchmark_test_00001.BenchmarkTest00001);
router.post('/BenchmarkTest00004', require('./benchmark_test_00004').BenchmarkTest00004);
router.post('/BenchmarkTest00005', require('./benchmark_test_00005').BenchmarkTest00005);
router.post('/BenchmarkTest00006/:id', require('./benchmark_test_00006').BenchmarkTest00006);
router.post('/BenchmarkTest00009', BenchmarkTest00009);
router.post('/BenchmarkTest00010', BenchmarkTest00010);
router.post('/BenchmarkTest00011', require('./benchmark_test_00011').BenchmarkTest00011);
router.post('/BenchmarkTest00013', BenchmarkTest00013);
router.post('/BenchmarkTest00015', BenchmarkTest00015);
router.post('/BenchmarkTest00017', require('./benchmark_test_00017').BenchmarkTest00017);
router.post('/BenchmarkTest00018', benchmark_test_00018.BenchmarkTest00018);
router.post('/BenchmarkTest00020', benchmark_test_00020.BenchmarkTest00020);
router.post('/BenchmarkTest00022', benchmark_test_00022.BenchmarkTest00022);
router.post('/BenchmarkTest00023', benchmark_test_00023.BenchmarkTest00023);
router.post('/BenchmarkTest00024', BenchmarkTest00024);
router.post('/BenchmarkTest00025', BenchmarkTest00025);
router.post('/BenchmarkTest00026', require('./benchmark_test_00026').BenchmarkTest00026);
router.post('/BenchmarkTest00027', benchmark_test_00027.BenchmarkTest00027);
router.post('/BenchmarkTest00028', benchmark_test_00028.BenchmarkTest00028);
router.post('/BenchmarkTest00030', benchmark_test_00030.BenchmarkTest00030);
router.post('/BenchmarkTest00031', require('./benchmark_test_00031').BenchmarkTest00031);
router.post('/BenchmarkTest00033', BenchmarkTest00033);
router.post('/BenchmarkTest00035', BenchmarkTest00035);
router.post('/BenchmarkTest00036', benchmark_test_00036.BenchmarkTest00036);
router.post('/BenchmarkTest00038', benchmark_test_00038.BenchmarkTest00038);
router.post('/BenchmarkTest00043', benchmark_test_00043.BenchmarkTest00043);
router.post('/BenchmarkTest00045', require('./benchmark_test_00045').BenchmarkTest00045);
router.post('/BenchmarkTest00046', require('./benchmark_test_00046').BenchmarkTest00046);
router.post('/BenchmarkTest00047/:id', benchmark_test_00047.BenchmarkTest00047);
router.post('/BenchmarkTest00048', require('./benchmark_test_00048').BenchmarkTest00048);
router.post('/BenchmarkTest00050', benchmark_test_00050.BenchmarkTest00050);
router.post('/BenchmarkTest00052', BenchmarkTest00052);
router.post('/BenchmarkTest00053', require('./benchmark_test_00053').BenchmarkTest00053);
router.post('/BenchmarkTest00054', require('./benchmark_test_00054').BenchmarkTest00054);
router.post('/BenchmarkTest00056', benchmark_test_00056.BenchmarkTest00056);
router.post('/BenchmarkTest00057', BenchmarkTest00057);
router.post('/BenchmarkTest00059', benchmark_test_00059.BenchmarkTest00059);
router.post('/BenchmarkTest00060', benchmark_test_00060.BenchmarkTest00060);
router.post('/BenchmarkTest00061', benchmark_test_00061.BenchmarkTest00061);
router.post('/BenchmarkTest00062', require('./benchmark_test_00062').BenchmarkTest00062);
router.post('/BenchmarkTest00063', BenchmarkTest00063);
router.post('/BenchmarkTest00064', BenchmarkTest00064);
router.post('/BenchmarkTest00065', BenchmarkTest00065);
router.post('/BenchmarkTest00066/:id', require('./benchmark_test_00066').BenchmarkTest00066);
router.post('/BenchmarkTest00070', BenchmarkTest00070);
router.post('/BenchmarkTest00071', BenchmarkTest00071);
router.post('/BenchmarkTest00072', require('./benchmark_test_00072').BenchmarkTest00072);
router.post('/BenchmarkTest00073/:id', benchmark_test_00073.BenchmarkTest00073);
router.post('/BenchmarkTest00074', benchmark_test_00074.BenchmarkTest00074);
router.post('/BenchmarkTest00076', benchmark_test_00076.BenchmarkTest00076);
router.post('/BenchmarkTest00078', require('./benchmark_test_00078').BenchmarkTest00078);
router.post('/BenchmarkTest00079', benchmark_test_00079.BenchmarkTest00079);
router.post('/BenchmarkTest00080/:id', BenchmarkTest00080);
router.post('/BenchmarkTest00082', BenchmarkTest00082);
router.post('/BenchmarkTest00083', require('./benchmark_test_00083').BenchmarkTest00083);
router.post('/BenchmarkTest00084', BenchmarkTest00084);
router.post('/BenchmarkTest00087', BenchmarkTest00087);
router.post('/BenchmarkTest00089', require('./benchmark_test_00089').BenchmarkTest00089);
router.post('/BenchmarkTest00090', benchmark_test_00090.BenchmarkTest00090);
router.post('/BenchmarkTest00092', BenchmarkTest00092);
router.post('/BenchmarkTest00093', BenchmarkTest00093);
router.post('/BenchmarkTest00097', BenchmarkTest00097);
router.post('/BenchmarkTest00099', BenchmarkTest00099);
router.post('/BenchmarkTest00100', BenchmarkTest00100);
router.post('/BenchmarkTest00103', require('./benchmark_test_00103').BenchmarkTest00103);
router.post('/BenchmarkTest00104', BenchmarkTest00104);
router.post('/BenchmarkTest00109', BenchmarkTest00109);
router.post('/BenchmarkTest00110', require('./benchmark_test_00110').BenchmarkTest00110);
router.post('/BenchmarkTest00112', BenchmarkTest00112);
router.post('/BenchmarkTest00113', require('./benchmark_test_00113').BenchmarkTest00113);
router.post('/BenchmarkTest00114', require('./benchmark_test_00114').BenchmarkTest00114);
router.post('/BenchmarkTest00115/:id', BenchmarkTest00115);
router.post('/BenchmarkTest00117', benchmark_test_00117.BenchmarkTest00117);
router.post('/BenchmarkTest00119', BenchmarkTest00119);
router.post('/BenchmarkTest00120', require('./benchmark_test_00120').BenchmarkTest00120);
router.post('/BenchmarkTest00121', require('./benchmark_test_00121').BenchmarkTest00121);
router.post('/BenchmarkTest00127', benchmark_test_00127.BenchmarkTest00127);
router.post('/BenchmarkTest00128', BenchmarkTest00128);
router.post('/BenchmarkTest00129', benchmark_test_00129.BenchmarkTest00129);
router.post('/BenchmarkTest00130', require('./benchmark_test_00130').BenchmarkTest00130);
router.post('/BenchmarkTest00133', require('./benchmark_test_00133').BenchmarkTest00133);
router.post('/BenchmarkTest00134', require('./benchmark_test_00134').BenchmarkTest00134);
router.post('/BenchmarkTest00135', benchmark_test_00135.BenchmarkTest00135);
router.post('/BenchmarkTest00136', BenchmarkTest00136);
router.post('/BenchmarkTest00137', require('./benchmark_test_00137').BenchmarkTest00137);
router.post('/BenchmarkTest00138', benchmark_test_00138.BenchmarkTest00138);
router.post('/BenchmarkTest00141', require('./benchmark_test_00141').BenchmarkTest00141);
router.post('/BenchmarkTest00143', require('./benchmark_test_00143').BenchmarkTest00143);
router.post('/BenchmarkTest00149', require('./benchmark_test_00149').BenchmarkTest00149);
router.post('/BenchmarkTest00152', benchmark_test_00152.BenchmarkTest00152);
router.post('/BenchmarkTest00155', require('./benchmark_test_00155').BenchmarkTest00155);
router.post('/BenchmarkTest00156', require('./benchmark_test_00156').BenchmarkTest00156);
router.post('/BenchmarkTest00158', BenchmarkTest00158);
router.post('/BenchmarkTest00161', benchmark_test_00161.BenchmarkTest00161);
router.post('/BenchmarkTest00162', require('./benchmark_test_00162').BenchmarkTest00162);
router.post('/BenchmarkTest00163', benchmark_test_00163.BenchmarkTest00163);
router.post('/BenchmarkTest00165', BenchmarkTest00165);
router.post('/BenchmarkTest00166', BenchmarkTest00166);
router.post('/BenchmarkTest00167', benchmark_test_00167.BenchmarkTest00167);
router.post('/BenchmarkTest00168', benchmark_test_00168.BenchmarkTest00168);
router.post('/BenchmarkTest00171', BenchmarkTest00171);
router.post('/BenchmarkTest00172', require('./benchmark_test_00172').BenchmarkTest00172);
router.post('/BenchmarkTest00173', benchmark_test_00173.BenchmarkTest00173);
router.post('/BenchmarkTest00177', benchmark_test_00177.BenchmarkTest00177);
router.post('/BenchmarkTest00178', benchmark_test_00178.BenchmarkTest00178);
router.post('/BenchmarkTest00179', BenchmarkTest00179);
router.post('/BenchmarkTest00180', benchmark_test_00180.BenchmarkTest00180);
router.post('/BenchmarkTest00181', require('./benchmark_test_00181').BenchmarkTest00181);
router.post('/BenchmarkTest00183', benchmark_test_00183.BenchmarkTest00183);
router.post('/BenchmarkTest00184/:id', benchmark_test_00184.BenchmarkTest00184);
router.post('/BenchmarkTest00185', BenchmarkTest00185);
router.post('/BenchmarkTest00186', benchmark_test_00186.BenchmarkTest00186);
router.post('/BenchmarkTest00188', BenchmarkTest00188);
router.post('/BenchmarkTest00189', BenchmarkTest00189);
router.post('/BenchmarkTest00191', benchmark_test_00191.BenchmarkTest00191);
router.post('/BenchmarkTest00192', BenchmarkTest00192);
router.post('/BenchmarkTest00194', require('./benchmark_test_00194').BenchmarkTest00194);
router.post('/BenchmarkTest00195', benchmark_test_00195.BenchmarkTest00195);
router.post('/BenchmarkTest00196', require('./benchmark_test_00196').BenchmarkTest00196);
router.post('/BenchmarkTest00197', benchmark_test_00197.BenchmarkTest00197);
router.post('/BenchmarkTest00200', require('./benchmark_test_00200').BenchmarkTest00200);
router.post('/BenchmarkTest00201', benchmark_test_00201.BenchmarkTest00201);
router.post('/BenchmarkTest00203', require('./benchmark_test_00203').BenchmarkTest00203);
router.post('/BenchmarkTest00205', BenchmarkTest00205);
router.post('/BenchmarkTest00207', require('./benchmark_test_00207').BenchmarkTest00207);
router.post('/BenchmarkTest00208', BenchmarkTest00208);
router.post('/BenchmarkTest00209', benchmark_test_00209.BenchmarkTest00209);
router.post('/BenchmarkTest00211', BenchmarkTest00211);
router.post('/BenchmarkTest00212', benchmark_test_00212.BenchmarkTest00212);
router.post('/BenchmarkTest00213', require('./benchmark_test_00213').BenchmarkTest00213);
router.post('/BenchmarkTest00214', benchmark_test_00214.BenchmarkTest00214);
router.post('/BenchmarkTest00215/:id', BenchmarkTest00215);
router.post('/BenchmarkTest00217', require('./benchmark_test_00217').BenchmarkTest00217);
router.post('/BenchmarkTest00218/:id', BenchmarkTest00218);
router.post('/BenchmarkTest00219', BenchmarkTest00219);
router.post('/BenchmarkTest00220', benchmark_test_00220.BenchmarkTest00220);
router.post('/BenchmarkTest00221', BenchmarkTest00221);
router.post('/BenchmarkTest00222', benchmark_test_00222.BenchmarkTest00222);
router.post('/BenchmarkTest00223', benchmark_test_00223.BenchmarkTest00223);
router.post('/BenchmarkTest00225', BenchmarkTest00225);
router.post('/BenchmarkTest00226', require('./benchmark_test_00226').BenchmarkTest00226);
router.post('/BenchmarkTest00227', BenchmarkTest00227);
router.post('/BenchmarkTest00228', require('./benchmark_test_00228').BenchmarkTest00228);
router.post('/BenchmarkTest00234', BenchmarkTest00234);
router.post('/BenchmarkTest00235', BenchmarkTest00235);
router.post('/BenchmarkTest00237', benchmark_test_00237.BenchmarkTest00237);
router.post('/BenchmarkTest00240', benchmark_test_00240.BenchmarkTest00240);
router.post('/BenchmarkTest00241', BenchmarkTest00241);
router.post('/BenchmarkTest00242', require('./benchmark_test_00242').BenchmarkTest00242);
router.post('/BenchmarkTest00244', require('./benchmark_test_00244').BenchmarkTest00244);
router.post('/BenchmarkTest00245', require('./benchmark_test_00245').BenchmarkTest00245);
router.post('/BenchmarkTest00248', benchmark_test_00248.BenchmarkTest00248);
router.post('/BenchmarkTest00249', require('./benchmark_test_00249').BenchmarkTest00249);
router.post('/BenchmarkTest00250', benchmark_test_00250.BenchmarkTest00250);
router.post('/BenchmarkTest00252', BenchmarkTest00252);
router.post('/BenchmarkTest00253', require('./benchmark_test_00253').BenchmarkTest00253);
router.post('/BenchmarkTest00258/:id', BenchmarkTest00258);
router.post('/BenchmarkTest00261', benchmark_test_00261.BenchmarkTest00261);
router.post('/BenchmarkTest00263', BenchmarkTest00263);
router.post('/BenchmarkTest00266', BenchmarkTest00266);
router.post('/BenchmarkTest00268', require('./benchmark_test_00268').BenchmarkTest00268);
router.post('/BenchmarkTest00269', require('./benchmark_test_00269').BenchmarkTest00269);
router.post('/BenchmarkTest00271', BenchmarkTest00271);
router.post('/BenchmarkTest00272', benchmark_test_00272.BenchmarkTest00272);
router.post('/BenchmarkTest00275', BenchmarkTest00275);
router.post('/BenchmarkTest00276', BenchmarkTest00276);
router.post('/BenchmarkTest00278', BenchmarkTest00278);
router.post('/BenchmarkTest00282/:id', BenchmarkTest00282);
router.post('/BenchmarkTest00283', require('./benchmark_test_00283').BenchmarkTest00283);
router.post('/BenchmarkTest00284', benchmark_test_00284.BenchmarkTest00284);
router.post('/BenchmarkTest00286', require('./benchmark_test_00286').BenchmarkTest00286);
router.post('/BenchmarkTest00288', require('./benchmark_test_00288').BenchmarkTest00288);
router.post('/BenchmarkTest00289', require('./benchmark_test_00289').BenchmarkTest00289);
router.post('/BenchmarkTest00290', BenchmarkTest00290);
router.post('/BenchmarkTest00291', require('./benchmark_test_00291').BenchmarkTest00291);
router.post('/BenchmarkTest00293', benchmark_test_00293.BenchmarkTest00293);
router.post('/BenchmarkTest00294', benchmark_test_00294.BenchmarkTest00294);
router.post('/BenchmarkTest00296', require('./benchmark_test_00296').BenchmarkTest00296);
router.post('/BenchmarkTest00298', require('./benchmark_test_00298').BenchmarkTest00298);
router.post('/BenchmarkTest00299', benchmark_test_00299.BenchmarkTest00299);
router.post('/BenchmarkTest00300', require('./benchmark_test_00300').BenchmarkTest00300);
router.post('/BenchmarkTest00301', benchmark_test_00301.BenchmarkTest00301);
router.post('/BenchmarkTest00304', BenchmarkTest00304);
router.post('/BenchmarkTest00305', benchmark_test_00305.BenchmarkTest00305);
router.post('/BenchmarkTest00308', BenchmarkTest00308);
router.post('/BenchmarkTest00309', benchmark_test_00309.BenchmarkTest00309);
router.post('/BenchmarkTest00310', require('./benchmark_test_00310').BenchmarkTest00310);
router.post('/BenchmarkTest00312', require('./benchmark_test_00312').BenchmarkTest00312);
router.post('/BenchmarkTest00313', require('./benchmark_test_00313').BenchmarkTest00313);
router.post('/BenchmarkTest00314', require('./benchmark_test_00314').BenchmarkTest00314);
router.post('/BenchmarkTest00315', require('./benchmark_test_00315').BenchmarkTest00315);
router.post('/BenchmarkTest00316', benchmark_test_00316.BenchmarkTest00316);
router.post('/BenchmarkTest00318', benchmark_test_00318.BenchmarkTest00318);
router.post('/BenchmarkTest00321', benchmark_test_00321.BenchmarkTest00321);
router.post('/BenchmarkTest00322', require('./benchmark_test_00322').BenchmarkTest00322);
router.post('/BenchmarkTest00323', BenchmarkTest00323);
router.post('/BenchmarkTest00324', benchmark_test_00324.BenchmarkTest00324);
router.post('/BenchmarkTest00326', benchmark_test_00326.BenchmarkTest00326);
router.post('/BenchmarkTest00330', BenchmarkTest00330);
router.post('/BenchmarkTest00332', BenchmarkTest00332);
router.post('/BenchmarkTest00333', benchmark_test_00333.BenchmarkTest00333);
router.post('/BenchmarkTest00334', require('./benchmark_test_00334').BenchmarkTest00334);
router.post('/BenchmarkTest00335', benchmark_test_00335.BenchmarkTest00335);
router.post('/BenchmarkTest00336', require('./benchmark_test_00336').BenchmarkTest00336);
router.post('/BenchmarkTest00338', BenchmarkTest00338);
router.post('/BenchmarkTest00339', BenchmarkTest00339);
router.post('/BenchmarkTest00343', require('./benchmark_test_00343').BenchmarkTest00343);
router.post('/BenchmarkTest00344', require('./benchmark_test_00344').BenchmarkTest00344);
router.post('/BenchmarkTest00345', BenchmarkTest00345);
router.post('/BenchmarkTest00346', require('./benchmark_test_00346').BenchmarkTest00346);
router.post('/BenchmarkTest00348', benchmark_test_00348.BenchmarkTest00348);
router.post('/BenchmarkTest00349', benchmark_test_00349.BenchmarkTest00349);
router.post('/BenchmarkTest00353', BenchmarkTest00353);
router.post('/BenchmarkTest00354', require('./benchmark_test_00354').BenchmarkTest00354);
router.post('/BenchmarkTest00355', benchmark_test_00355.BenchmarkTest00355);
router.post('/BenchmarkTest00358', BenchmarkTest00358);
const routeTable = [
  { path: '/BenchmarkTest00003', handler: require('./benchmark_test_00003').BenchmarkTest00003 },
  { path: '/BenchmarkTest00007', handler: require('./benchmark_test_00007').BenchmarkTest00007 },
  { path: '/BenchmarkTest00008', handler: require('./benchmark_test_00008').BenchmarkTest00008 },
  { path: '/BenchmarkTest00034', handler: require('./benchmark_test_00034').BenchmarkTest00034 },
  { path: '/BenchmarkTest00037', handler: require('./benchmark_test_00037').BenchmarkTest00037 },
  { path: '/BenchmarkTest00040', handler: require('./benchmark_test_00040').BenchmarkTest00040 },
  { path: '/BenchmarkTest00041', handler: require('./benchmark_test_00041').BenchmarkTest00041 },
  { path: '/BenchmarkTest00042', handler: require('./benchmark_test_00042').BenchmarkTest00042 },
  { path: '/BenchmarkTest00049/:id', handler: require('./benchmark_test_00049').BenchmarkTest00049 },
  { path: '/BenchmarkTest00051', handler: require('./benchmark_test_00051').BenchmarkTest00051 },
  { path: '/BenchmarkTest00058', handler: require('./benchmark_test_00058').BenchmarkTest00058 },
  { path: '/BenchmarkTest00069', handler: require('./benchmark_test_00069').BenchmarkTest00069 },
  { path: '/BenchmarkTest00075', handler: require('./benchmark_test_00075').BenchmarkTest00075 },
  { path: '/BenchmarkTest00081', handler: require('./benchmark_test_00081').BenchmarkTest00081 },
  { path: '/BenchmarkTest00085', handler: require('./benchmark_test_00085').BenchmarkTest00085 },
  { path: '/BenchmarkTest00096', handler: require('./benchmark_test_00096').BenchmarkTest00096 },
  { path: '/BenchmarkTest00102', handler: require('./benchmark_test_00102').BenchmarkTest00102 },
  { path: '/BenchmarkTest00105', handler: require('./benchmark_test_00105').BenchmarkTest00105 },
  { path: '/BenchmarkTest00106', handler: require('./benchmark_test_00106').BenchmarkTest00106 },
  { path: '/BenchmarkTest00111', handler: require('./benchmark_test_00111').BenchmarkTest00111 },
  { path: '/BenchmarkTest00123', handler: require('./benchmark_test_00123').BenchmarkTest00123 },
  { path: '/BenchmarkTest00124', handler: require('./benchmark_test_00124').BenchmarkTest00124 },
  { path: '/BenchmarkTest00125', handler: require('./benchmark_test_00125').BenchmarkTest00125 },
  { path: '/BenchmarkTest00126', handler: require('./benchmark_test_00126').BenchmarkTest00126 },
  { path: '/BenchmarkTest00131', handler: require('./benchmark_test_00131').BenchmarkTest00131 },
  { path: '/BenchmarkTest00132', handler: require('./benchmark_test_00132').BenchmarkTest00132 },
  { path: '/BenchmarkTest00140', handler: require('./benchmark_test_00140').BenchmarkTest00140 },
  { path: '/BenchmarkTest00146', handler: require('./benchmark_test_00146').BenchmarkTest00146 },
  { path: '/BenchmarkTest00150', handler: require('./benchmark_test_00150').BenchmarkTest00150 },
  { path: '/BenchmarkTest00157', handler: require('./benchmark_test_00157').BenchmarkTest00157 },
  { path: '/BenchmarkTest00159', handler: require('./benchmark_test_00159').BenchmarkTest00159 },
  { path: '/BenchmarkTest00164', handler: require('./benchmark_test_00164').BenchmarkTest00164 },
  { path: '/BenchmarkTest00169', handler: require('./benchmark_test_00169').BenchmarkTest00169 },
  { path: '/BenchmarkTest00174', handler: require('./benchmark_test_00174').BenchmarkTest00174 },
  { path: '/BenchmarkTest00175', handler: require('./benchmark_test_00175').BenchmarkTest00175 },
  { path: '/BenchmarkTest00176/:id', handler: require('./benchmark_test_00176').BenchmarkTest00176 },
  { path: '/BenchmarkTest00182', handler: require('./benchmark_test_00182').BenchmarkTest00182 },
  { path: '/BenchmarkTest00190', handler: require('./benchmark_test_00190').BenchmarkTest00190 },
  { path: '/BenchmarkTest00193', handler: require('./benchmark_test_00193').BenchmarkTest00193 },
  { path: '/BenchmarkTest00198/:id', handler: require('./benchmark_test_00198').BenchmarkTest00198 },
  { path: '/BenchmarkTest00199', handler: require('./benchmark_test_00199').BenchmarkTest00199 },
  { path: '/BenchmarkTest00224', handler: require('./benchmark_test_00224').BenchmarkTest00224 },
  { path: '/BenchmarkTest00231', handler: require('./benchmark_test_00231').BenchmarkTest00231 },
  { path: '/BenchmarkTest00232', handler: require('./benchmark_test_00232').BenchmarkTest00232 },
  { path: '/BenchmarkTest00243', handler: require('./benchmark_test_00243').BenchmarkTest00243 },
  { path: '/BenchmarkTest00254', handler: require('./benchmark_test_00254').BenchmarkTest00254 },
  { path: '/BenchmarkTest00256', handler: require('./benchmark_test_00256').BenchmarkTest00256 },
  { path: '/BenchmarkTest00260', handler: require('./benchmark_test_00260').BenchmarkTest00260 },
  { path: '/BenchmarkTest00262', handler: require('./benchmark_test_00262').BenchmarkTest00262 },
  { path: '/BenchmarkTest00265/:id', handler: require('./benchmark_test_00265').BenchmarkTest00265 },
  { path: '/BenchmarkTest00267', handler: require('./benchmark_test_00267').BenchmarkTest00267 },
  { path: '/BenchmarkTest00270', handler: require('./benchmark_test_00270').BenchmarkTest00270 },
  { path: '/BenchmarkTest00273', handler: require('./benchmark_test_00273').BenchmarkTest00273 },
  { path: '/BenchmarkTest00279', handler: require('./benchmark_test_00279').BenchmarkTest00279 },
  { path: '/BenchmarkTest00281', handler: require('./benchmark_test_00281').BenchmarkTest00281 },
  { path: '/BenchmarkTest00287', handler: require('./benchmark_test_00287').BenchmarkTest00287 },
  { path: '/BenchmarkTest00292', handler: require('./benchmark_test_00292').BenchmarkTest00292 },
  { path: '/BenchmarkTest00303', handler: require('./benchmark_test_00303').BenchmarkTest00303 },
  { path: '/BenchmarkTest00306', handler: require('./benchmark_test_00306').BenchmarkTest00306 },
  { path: '/BenchmarkTest00307', handler: require('./benchmark_test_00307').BenchmarkTest00307 },
  { path: '/BenchmarkTest00319', handler: require('./benchmark_test_00319').BenchmarkTest00319 },
  { path: '/BenchmarkTest00320', handler: require('./benchmark_test_00320').BenchmarkTest00320 },
  { path: '/BenchmarkTest00325', handler: require('./benchmark_test_00325').BenchmarkTest00325 },
  { path: '/BenchmarkTest00327', handler: require('./benchmark_test_00327').BenchmarkTest00327 },
  { path: '/BenchmarkTest00331', handler: require('./benchmark_test_00331').BenchmarkTest00331 },
  { path: '/BenchmarkTest00340', handler: require('./benchmark_test_00340').BenchmarkTest00340 },
  { path: '/BenchmarkTest00342', handler: require('./benchmark_test_00342').BenchmarkTest00342 },
  { path: '/BenchmarkTest00350', handler: require('./benchmark_test_00350').BenchmarkTest00350 },
  { path: '/BenchmarkTest00351', handler: require('./benchmark_test_00351').BenchmarkTest00351 },
  { path: '/BenchmarkTest00352', handler: require('./benchmark_test_00352').BenchmarkTest00352 },
  { path: '/BenchmarkTest00357', handler: require('./benchmark_test_00357').BenchmarkTest00357 },
  { path: '/BenchmarkTest00360', handler: require('./benchmark_test_00360').BenchmarkTest00360 },
];
for (const route of routeTable) {
  router.post(route.path, route.handler);
}
router.use(require('./router_1').routes());
router.use(require('./router_2').routes());
router.use(require('./router_3').routes());
app.use(router.routes()).use(router.allowedMethods());
app.on('error', (err, ctx) => {
  ctx.res.statusCode = 500;
});
module.exports = app;
