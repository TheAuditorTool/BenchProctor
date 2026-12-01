const Koa = require('koa');
const Router = require('@koa/router');
const bodyParser = require('koa-bodyparser');
const benchmark_test_00001 = require('./benchmark_test_00001');
const benchmark_test_00004 = require('./benchmark_test_00004');
const benchmark_test_00006 = require('./benchmark_test_00006');
const benchmark_test_00007 = require('./benchmark_test_00007');
const benchmark_test_00008 = require('./benchmark_test_00008');
const { BenchmarkTest00009 } = require('./benchmark_test_00009');
const benchmark_test_00011 = require('./benchmark_test_00011');
const { BenchmarkTest00016 } = require('./benchmark_test_00016');
const { BenchmarkTest00018 } = require('./benchmark_test_00018');
const benchmark_test_00023 = require('./benchmark_test_00023');
const { BenchmarkTest00024 } = require('./benchmark_test_00024');
const benchmark_test_00028 = require('./benchmark_test_00028');
const benchmark_test_00030 = require('./benchmark_test_00030');
const { BenchmarkTest00033 } = require('./benchmark_test_00033');
const benchmark_test_00034 = require('./benchmark_test_00034');
const benchmark_test_00039 = require('./benchmark_test_00039');
const benchmark_test_00040 = require('./benchmark_test_00040');
const { BenchmarkTest00043 } = require('./benchmark_test_00043');
const benchmark_test_00046 = require('./benchmark_test_00046');
const benchmark_test_00047 = require('./benchmark_test_00047');
const benchmark_test_00049 = require('./benchmark_test_00049');
const { BenchmarkTest00050 } = require('./benchmark_test_00050');
const benchmark_test_00055 = require('./benchmark_test_00055');
const { BenchmarkTest00056 } = require('./benchmark_test_00056');
const benchmark_test_00057 = require('./benchmark_test_00057');
const { BenchmarkTest00058 } = require('./benchmark_test_00058');
const benchmark_test_00060 = require('./benchmark_test_00060');
const { BenchmarkTest00062 } = require('./benchmark_test_00062');
const benchmark_test_00065 = require('./benchmark_test_00065');
const benchmark_test_00066 = require('./benchmark_test_00066');
const benchmark_test_00069 = require('./benchmark_test_00069');
const { BenchmarkTest00070 } = require('./benchmark_test_00070');
const benchmark_test_00071 = require('./benchmark_test_00071');
const benchmark_test_00073 = require('./benchmark_test_00073');
const benchmark_test_00074 = require('./benchmark_test_00074');
const { BenchmarkTest00076 } = require('./benchmark_test_00076');
const benchmark_test_00077 = require('./benchmark_test_00077');
const { BenchmarkTest00078 } = require('./benchmark_test_00078');
const { BenchmarkTest00081 } = require('./benchmark_test_00081');
const benchmark_test_00082 = require('./benchmark_test_00082');
const { BenchmarkTest00083 } = require('./benchmark_test_00083');
const { BenchmarkTest00084 } = require('./benchmark_test_00084');
const { BenchmarkTest00088 } = require('./benchmark_test_00088');
const { BenchmarkTest00089 } = require('./benchmark_test_00089');
const { BenchmarkTest00090 } = require('./benchmark_test_00090');
const benchmark_test_00093 = require('./benchmark_test_00093');
const { BenchmarkTest00094 } = require('./benchmark_test_00094');
const { BenchmarkTest00102 } = require('./benchmark_test_00102');
const { BenchmarkTest00103 } = require('./benchmark_test_00103');
const { BenchmarkTest00104 } = require('./benchmark_test_00104');
const benchmark_test_00111 = require('./benchmark_test_00111');
const { BenchmarkTest00112 } = require('./benchmark_test_00112');
const { BenchmarkTest00113 } = require('./benchmark_test_00113');
const benchmark_test_00117 = require('./benchmark_test_00117');
const { BenchmarkTest00118 } = require('./benchmark_test_00118');
const benchmark_test_00119 = require('./benchmark_test_00119');
const { BenchmarkTest00120 } = require('./benchmark_test_00120');
const { BenchmarkTest00123 } = require('./benchmark_test_00123');
const benchmark_test_00131 = require('./benchmark_test_00131');
const { BenchmarkTest00134 } = require('./benchmark_test_00134');
const { BenchmarkTest00138 } = require('./benchmark_test_00138');
const benchmark_test_00139 = require('./benchmark_test_00139');
const benchmark_test_00140 = require('./benchmark_test_00140');
const benchmark_test_00141 = require('./benchmark_test_00141');
const benchmark_test_00142 = require('./benchmark_test_00142');
const { BenchmarkTest00144 } = require('./benchmark_test_00144');
const benchmark_test_00153 = require('./benchmark_test_00153');
const { BenchmarkTest00156 } = require('./benchmark_test_00156');
const benchmark_test_00157 = require('./benchmark_test_00157');
const { BenchmarkTest00159 } = require('./benchmark_test_00159');
const benchmark_test_00162 = require('./benchmark_test_00162');
const { BenchmarkTest00163 } = require('./benchmark_test_00163');
const benchmark_test_00173 = require('./benchmark_test_00173');
const { BenchmarkTest00178 } = require('./benchmark_test_00178');
const { BenchmarkTest00180 } = require('./benchmark_test_00180');
const benchmark_test_00181 = require('./benchmark_test_00181');
const benchmark_test_00185 = require('./benchmark_test_00185');
const { BenchmarkTest00186 } = require('./benchmark_test_00186');
const benchmark_test_00188 = require('./benchmark_test_00188');
const benchmark_test_00190 = require('./benchmark_test_00190');
const { BenchmarkTest00191 } = require('./benchmark_test_00191');
const { BenchmarkTest00192 } = require('./benchmark_test_00192');
const benchmark_test_00196 = require('./benchmark_test_00196');
const benchmark_test_00197 = require('./benchmark_test_00197');
const { BenchmarkTest00204 } = require('./benchmark_test_00204');
const benchmark_test_00209 = require('./benchmark_test_00209');
const { BenchmarkTest00213 } = require('./benchmark_test_00213');
const { BenchmarkTest00218 } = require('./benchmark_test_00218');
const benchmark_test_00220 = require('./benchmark_test_00220');
const benchmark_test_00221 = require('./benchmark_test_00221');
const { BenchmarkTest00222 } = require('./benchmark_test_00222');
const benchmark_test_00225 = require('./benchmark_test_00225');
const { BenchmarkTest00227 } = require('./benchmark_test_00227');
const { BenchmarkTest00229 } = require('./benchmark_test_00229');
const { BenchmarkTest00233 } = require('./benchmark_test_00233');
const benchmark_test_00235 = require('./benchmark_test_00235');
const benchmark_test_00236 = require('./benchmark_test_00236');
const benchmark_test_00238 = require('./benchmark_test_00238');
const benchmark_test_00240 = require('./benchmark_test_00240');
const benchmark_test_00241 = require('./benchmark_test_00241');
const { BenchmarkTest00243 } = require('./benchmark_test_00243');
const { BenchmarkTest00244 } = require('./benchmark_test_00244');
const { BenchmarkTest00245 } = require('./benchmark_test_00245');
const { BenchmarkTest00248 } = require('./benchmark_test_00248');
const benchmark_test_00250 = require('./benchmark_test_00250');
const benchmark_test_00252 = require('./benchmark_test_00252');
const { BenchmarkTest00253 } = require('./benchmark_test_00253');
const { BenchmarkTest00255 } = require('./benchmark_test_00255');
const { BenchmarkTest00256 } = require('./benchmark_test_00256');
const benchmark_test_00261 = require('./benchmark_test_00261');
const { BenchmarkTest00264 } = require('./benchmark_test_00264');
const benchmark_test_00267 = require('./benchmark_test_00267');
const { BenchmarkTest00268 } = require('./benchmark_test_00268');
const benchmark_test_00269 = require('./benchmark_test_00269');
const benchmark_test_00271 = require('./benchmark_test_00271');
const benchmark_test_00274 = require('./benchmark_test_00274');
const { BenchmarkTest00277 } = require('./benchmark_test_00277');
const benchmark_test_00278 = require('./benchmark_test_00278');
const { BenchmarkTest00282 } = require('./benchmark_test_00282');
const { BenchmarkTest00283 } = require('./benchmark_test_00283');
const benchmark_test_00284 = require('./benchmark_test_00284');
const { BenchmarkTest00287 } = require('./benchmark_test_00287');
const benchmark_test_00290 = require('./benchmark_test_00290');
const { BenchmarkTest00297 } = require('./benchmark_test_00297');
const { BenchmarkTest00298 } = require('./benchmark_test_00298');
const benchmark_test_00299 = require('./benchmark_test_00299');
const benchmark_test_00302 = require('./benchmark_test_00302');
const benchmark_test_00307 = require('./benchmark_test_00307');
const { BenchmarkTest00311 } = require('./benchmark_test_00311');
const { BenchmarkTest00317 } = require('./benchmark_test_00317');
const benchmark_test_00319 = require('./benchmark_test_00319');
const { BenchmarkTest00320 } = require('./benchmark_test_00320');
const { BenchmarkTest00325 } = require('./benchmark_test_00325');
const { BenchmarkTest00326 } = require('./benchmark_test_00326');
const { BenchmarkTest00328 } = require('./benchmark_test_00328');
const { BenchmarkTest00332 } = require('./benchmark_test_00332');
const benchmark_test_00341 = require('./benchmark_test_00341');
const benchmark_test_00346 = require('./benchmark_test_00346');
const benchmark_test_00349 = require('./benchmark_test_00349');
const { BenchmarkTest00350 } = require('./benchmark_test_00350');
const { BenchmarkTest00353 } = require('./benchmark_test_00353');
const benchmark_test_00355 = require('./benchmark_test_00355');
const { BenchmarkTest00356 } = require('./benchmark_test_00356');
const { BenchmarkTest00360 } = require('./benchmark_test_00360');
const app = new Koa();
app.use(bodyParser({ enableTypes: ['json', 'form', 'text'], extendTypes: { text: ['application/xml', 'text/xml'] } }));
const router = new Router();
app.use(async (ctx, next) => {
  await next();
  ctx.set('X-Content-Type-Options', 'nosniff');
});
router.post('/BenchmarkTest00001', benchmark_test_00001.BenchmarkTest00001);
router.post('/BenchmarkTest00002', require('./benchmark_test_00002').BenchmarkTest00002);
router.post('/BenchmarkTest00003', require('./benchmark_test_00003').BenchmarkTest00003);
router.post('/BenchmarkTest00004/:id', benchmark_test_00004.BenchmarkTest00004);
router.post('/BenchmarkTest00005', require('./benchmark_test_00005').BenchmarkTest00005);
router.post('/BenchmarkTest00006', benchmark_test_00006.BenchmarkTest00006);
router.post('/BenchmarkTest00007', benchmark_test_00007.BenchmarkTest00007);
router.post('/BenchmarkTest00008', benchmark_test_00008.BenchmarkTest00008);
router.post('/BenchmarkTest00009', BenchmarkTest00009);
router.post('/BenchmarkTest00010', require('./benchmark_test_00010').BenchmarkTest00010);
router.post('/BenchmarkTest00011', benchmark_test_00011.BenchmarkTest00011);
router.post('/BenchmarkTest00016', BenchmarkTest00016);
router.post('/BenchmarkTest00017', require('./benchmark_test_00017').BenchmarkTest00017);
router.post('/BenchmarkTest00018', BenchmarkTest00018);
router.post('/BenchmarkTest00021', require('./benchmark_test_00021').BenchmarkTest00021);
router.post('/BenchmarkTest00023', benchmark_test_00023.BenchmarkTest00023);
router.post('/BenchmarkTest00024/:id', BenchmarkTest00024);
router.post('/BenchmarkTest00026', require('./benchmark_test_00026').BenchmarkTest00026);
router.post('/BenchmarkTest00027', require('./benchmark_test_00027').BenchmarkTest00027);
router.post('/BenchmarkTest00028', benchmark_test_00028.BenchmarkTest00028);
router.post('/BenchmarkTest00030', benchmark_test_00030.BenchmarkTest00030);
router.post('/BenchmarkTest00032', require('./benchmark_test_00032').BenchmarkTest00032);
router.post('/BenchmarkTest00033', BenchmarkTest00033);
router.post('/BenchmarkTest00034', benchmark_test_00034.BenchmarkTest00034);
router.post('/BenchmarkTest00035', require('./benchmark_test_00035').BenchmarkTest00035);
router.post('/BenchmarkTest00036', require('./benchmark_test_00036').BenchmarkTest00036);
router.post('/BenchmarkTest00037', require('./benchmark_test_00037').BenchmarkTest00037);
router.post('/BenchmarkTest00039', benchmark_test_00039.BenchmarkTest00039);
router.post('/BenchmarkTest00040', benchmark_test_00040.BenchmarkTest00040);
router.post('/BenchmarkTest00043', BenchmarkTest00043);
router.post('/BenchmarkTest00044', require('./benchmark_test_00044').BenchmarkTest00044);
router.post('/BenchmarkTest00046', benchmark_test_00046.BenchmarkTest00046);
router.post('/BenchmarkTest00047', benchmark_test_00047.BenchmarkTest00047);
router.post('/BenchmarkTest00049/:id', benchmark_test_00049.BenchmarkTest00049);
router.post('/BenchmarkTest00050', BenchmarkTest00050);
router.post('/BenchmarkTest00051', require('./benchmark_test_00051').BenchmarkTest00051);
router.post('/BenchmarkTest00052', require('./benchmark_test_00052').BenchmarkTest00052);
router.post('/BenchmarkTest00053', require('./benchmark_test_00053').BenchmarkTest00053);
router.post('/BenchmarkTest00054', require('./benchmark_test_00054').BenchmarkTest00054);
router.post('/BenchmarkTest00055', benchmark_test_00055.BenchmarkTest00055);
router.post('/BenchmarkTest00056', BenchmarkTest00056);
router.post('/BenchmarkTest00057', benchmark_test_00057.BenchmarkTest00057);
router.post('/BenchmarkTest00058', BenchmarkTest00058);
router.post('/BenchmarkTest00060', benchmark_test_00060.BenchmarkTest00060);
router.post('/BenchmarkTest00062', BenchmarkTest00062);
router.post('/BenchmarkTest00063', require('./benchmark_test_00063').BenchmarkTest00063);
router.post('/BenchmarkTest00064', require('./benchmark_test_00064').BenchmarkTest00064);
router.post('/BenchmarkTest00065/:id', benchmark_test_00065.BenchmarkTest00065);
router.post('/BenchmarkTest00066', benchmark_test_00066.BenchmarkTest00066);
router.post('/BenchmarkTest00069', benchmark_test_00069.BenchmarkTest00069);
router.post('/BenchmarkTest00070', BenchmarkTest00070);
router.post('/BenchmarkTest00071/:id', benchmark_test_00071.BenchmarkTest00071);
router.post('/BenchmarkTest00073', benchmark_test_00073.BenchmarkTest00073);
router.post('/BenchmarkTest00074', benchmark_test_00074.BenchmarkTest00074);
router.post('/BenchmarkTest00076', BenchmarkTest00076);
router.post('/BenchmarkTest00077', benchmark_test_00077.BenchmarkTest00077);
router.post('/BenchmarkTest00078', BenchmarkTest00078);
router.post('/BenchmarkTest00079', require('./benchmark_test_00079').BenchmarkTest00079);
router.post('/BenchmarkTest00081/:id', BenchmarkTest00081);
router.post('/BenchmarkTest00082', benchmark_test_00082.BenchmarkTest00082);
router.post('/BenchmarkTest00083', BenchmarkTest00083);
router.post('/BenchmarkTest00084', BenchmarkTest00084);
router.post('/BenchmarkTest00088/:id', BenchmarkTest00088);
router.post('/BenchmarkTest00089/:id', BenchmarkTest00089);
router.post('/BenchmarkTest00090', BenchmarkTest00090);
router.post('/BenchmarkTest00092', require('./benchmark_test_00092').BenchmarkTest00092);
router.post('/BenchmarkTest00093', benchmark_test_00093.BenchmarkTest00093);
router.post('/BenchmarkTest00094', BenchmarkTest00094);
router.post('/BenchmarkTest00099', require('./benchmark_test_00099').BenchmarkTest00099);
router.post('/BenchmarkTest00102', BenchmarkTest00102);
router.post('/BenchmarkTest00103', BenchmarkTest00103);
router.post('/BenchmarkTest00104', BenchmarkTest00104);
router.post('/BenchmarkTest00109', require('./benchmark_test_00109').BenchmarkTest00109);
router.post('/BenchmarkTest00111', benchmark_test_00111.BenchmarkTest00111);
router.post('/BenchmarkTest00112/:id', BenchmarkTest00112);
router.post('/BenchmarkTest00113', BenchmarkTest00113);
router.post('/BenchmarkTest00115', require('./benchmark_test_00115').BenchmarkTest00115);
router.post('/BenchmarkTest00116', require('./benchmark_test_00116').BenchmarkTest00116);
router.post('/BenchmarkTest00117', benchmark_test_00117.BenchmarkTest00117);
router.post('/BenchmarkTest00118', BenchmarkTest00118);
router.post('/BenchmarkTest00119', benchmark_test_00119.BenchmarkTest00119);
router.post('/BenchmarkTest00120', BenchmarkTest00120);
router.post('/BenchmarkTest00121', require('./benchmark_test_00121').BenchmarkTest00121);
router.post('/BenchmarkTest00123', BenchmarkTest00123);
router.post('/BenchmarkTest00126', require('./benchmark_test_00126').BenchmarkTest00126);
router.post('/BenchmarkTest00130', require('./benchmark_test_00130').BenchmarkTest00130);
router.post('/BenchmarkTest00131', benchmark_test_00131.BenchmarkTest00131);
router.post('/BenchmarkTest00132', require('./benchmark_test_00132').BenchmarkTest00132);
router.post('/BenchmarkTest00134', BenchmarkTest00134);
router.post('/BenchmarkTest00135', require('./benchmark_test_00135').BenchmarkTest00135);
router.post('/BenchmarkTest00136', require('./benchmark_test_00136').BenchmarkTest00136);
router.post('/BenchmarkTest00138', BenchmarkTest00138);
router.post('/BenchmarkTest00139', benchmark_test_00139.BenchmarkTest00139);
router.post('/BenchmarkTest00140', benchmark_test_00140.BenchmarkTest00140);
router.post('/BenchmarkTest00141', benchmark_test_00141.BenchmarkTest00141);
router.post('/BenchmarkTest00142', benchmark_test_00142.BenchmarkTest00142);
router.post('/BenchmarkTest00144', BenchmarkTest00144);
router.post('/BenchmarkTest00153', benchmark_test_00153.BenchmarkTest00153);
router.post('/BenchmarkTest00156', BenchmarkTest00156);
router.post('/BenchmarkTest00157', benchmark_test_00157.BenchmarkTest00157);
router.post('/BenchmarkTest00158', require('./benchmark_test_00158').BenchmarkTest00158);
router.post('/BenchmarkTest00159', BenchmarkTest00159);
router.post('/BenchmarkTest00160', require('./benchmark_test_00160').BenchmarkTest00160);
router.post('/BenchmarkTest00162', benchmark_test_00162.BenchmarkTest00162);
router.post('/BenchmarkTest00163/:id', BenchmarkTest00163);
router.post('/BenchmarkTest00167', require('./benchmark_test_00167').BenchmarkTest00167);
router.post('/BenchmarkTest00168', require('./benchmark_test_00168').BenchmarkTest00168);
router.post('/BenchmarkTest00170', require('./benchmark_test_00170').BenchmarkTest00170);
router.post('/BenchmarkTest00173', benchmark_test_00173.BenchmarkTest00173);
router.post('/BenchmarkTest00174', require('./benchmark_test_00174').BenchmarkTest00174);
router.post('/BenchmarkTest00178', BenchmarkTest00178);
router.post('/BenchmarkTest00180', BenchmarkTest00180);
router.post('/BenchmarkTest00181', benchmark_test_00181.BenchmarkTest00181);
router.post('/BenchmarkTest00185', benchmark_test_00185.BenchmarkTest00185);
router.post('/BenchmarkTest00186', BenchmarkTest00186);
router.post('/BenchmarkTest00188', benchmark_test_00188.BenchmarkTest00188);
router.post('/BenchmarkTest00190', benchmark_test_00190.BenchmarkTest00190);
router.post('/BenchmarkTest00191', BenchmarkTest00191);
router.post('/BenchmarkTest00192/:id', BenchmarkTest00192);
router.post('/BenchmarkTest00193', require('./benchmark_test_00193').BenchmarkTest00193);
router.post('/BenchmarkTest00194', require('./benchmark_test_00194').BenchmarkTest00194);
router.post('/BenchmarkTest00196', benchmark_test_00196.BenchmarkTest00196);
router.post('/BenchmarkTest00197', benchmark_test_00197.BenchmarkTest00197);
router.post('/BenchmarkTest00198', require('./benchmark_test_00198').BenchmarkTest00198);
router.post('/BenchmarkTest00199/:id', require('./benchmark_test_00199').BenchmarkTest00199);
router.post('/BenchmarkTest00204', BenchmarkTest00204);
router.post('/BenchmarkTest00208', require('./benchmark_test_00208').BenchmarkTest00208);
router.post('/BenchmarkTest00209', benchmark_test_00209.BenchmarkTest00209);
router.post('/BenchmarkTest00210', require('./benchmark_test_00210').BenchmarkTest00210);
router.post('/BenchmarkTest00212', require('./benchmark_test_00212').BenchmarkTest00212);
router.post('/BenchmarkTest00213', BenchmarkTest00213);
router.post('/BenchmarkTest00215', require('./benchmark_test_00215').BenchmarkTest00215);
router.post('/BenchmarkTest00216', require('./benchmark_test_00216').BenchmarkTest00216);
router.post('/BenchmarkTest00218', BenchmarkTest00218);
router.post('/BenchmarkTest00220', benchmark_test_00220.BenchmarkTest00220);
router.post('/BenchmarkTest00221', benchmark_test_00221.BenchmarkTest00221);
router.post('/BenchmarkTest00222', BenchmarkTest00222);
router.post('/BenchmarkTest00223', require('./benchmark_test_00223').BenchmarkTest00223);
router.post('/BenchmarkTest00224', require('./benchmark_test_00224').BenchmarkTest00224);
router.post('/BenchmarkTest00225/:id', benchmark_test_00225.BenchmarkTest00225);
router.post('/BenchmarkTest00227', BenchmarkTest00227);
router.post('/BenchmarkTest00229', BenchmarkTest00229);
router.post('/BenchmarkTest00233', BenchmarkTest00233);
router.post('/BenchmarkTest00234', require('./benchmark_test_00234').BenchmarkTest00234);
router.post('/BenchmarkTest00235', benchmark_test_00235.BenchmarkTest00235);
router.post('/BenchmarkTest00236', benchmark_test_00236.BenchmarkTest00236);
router.post('/BenchmarkTest00237', require('./benchmark_test_00237').BenchmarkTest00237);
router.post('/BenchmarkTest00238', benchmark_test_00238.BenchmarkTest00238);
router.post('/BenchmarkTest00239', require('./benchmark_test_00239').BenchmarkTest00239);
router.post('/BenchmarkTest00240', benchmark_test_00240.BenchmarkTest00240);
router.post('/BenchmarkTest00241', benchmark_test_00241.BenchmarkTest00241);
router.post('/BenchmarkTest00243', BenchmarkTest00243);
router.post('/BenchmarkTest00244', BenchmarkTest00244);
router.post('/BenchmarkTest00245', BenchmarkTest00245);
router.post('/BenchmarkTest00248', BenchmarkTest00248);
router.post('/BenchmarkTest00250', benchmark_test_00250.BenchmarkTest00250);
router.post('/BenchmarkTest00251', require('./benchmark_test_00251').BenchmarkTest00251);
router.post('/BenchmarkTest00252', benchmark_test_00252.BenchmarkTest00252);
router.post('/BenchmarkTest00253', BenchmarkTest00253);
router.post('/BenchmarkTest00254', require('./benchmark_test_00254').BenchmarkTest00254);
router.post('/BenchmarkTest00255', BenchmarkTest00255);
router.post('/BenchmarkTest00256/:id', BenchmarkTest00256);
router.post('/BenchmarkTest00257', require('./benchmark_test_00257').BenchmarkTest00257);
router.post('/BenchmarkTest00260', require('./benchmark_test_00260').BenchmarkTest00260);
router.post('/BenchmarkTest00261', benchmark_test_00261.BenchmarkTest00261);
router.post('/BenchmarkTest00263', require('./benchmark_test_00263').BenchmarkTest00263);
router.post('/BenchmarkTest00264', BenchmarkTest00264);
router.post('/BenchmarkTest00267', benchmark_test_00267.BenchmarkTest00267);
router.post('/BenchmarkTest00268', BenchmarkTest00268);
router.post('/BenchmarkTest00269/:id', benchmark_test_00269.BenchmarkTest00269);
router.post('/BenchmarkTest00271', benchmark_test_00271.BenchmarkTest00271);
router.post('/BenchmarkTest00274', benchmark_test_00274.BenchmarkTest00274);
router.post('/BenchmarkTest00277', BenchmarkTest00277);
router.post('/BenchmarkTest00278', benchmark_test_00278.BenchmarkTest00278);
router.post('/BenchmarkTest00281', require('./benchmark_test_00281').BenchmarkTest00281);
router.post('/BenchmarkTest00282/:id', BenchmarkTest00282);
router.post('/BenchmarkTest00283', BenchmarkTest00283);
router.post('/BenchmarkTest00284', benchmark_test_00284.BenchmarkTest00284);
router.post('/BenchmarkTest00285', require('./benchmark_test_00285').BenchmarkTest00285);
router.post('/BenchmarkTest00287', BenchmarkTest00287);
router.post('/BenchmarkTest00290', benchmark_test_00290.BenchmarkTest00290);
router.post('/BenchmarkTest00291', require('./benchmark_test_00291').BenchmarkTest00291);
router.post('/BenchmarkTest00296', require('./benchmark_test_00296').BenchmarkTest00296);
router.post('/BenchmarkTest00297', BenchmarkTest00297);
router.post('/BenchmarkTest00298', BenchmarkTest00298);
router.post('/BenchmarkTest00299', benchmark_test_00299.BenchmarkTest00299);
router.post('/BenchmarkTest00302', benchmark_test_00302.BenchmarkTest00302);
router.post('/BenchmarkTest00305', require('./benchmark_test_00305').BenchmarkTest00305);
router.post('/BenchmarkTest00307', benchmark_test_00307.BenchmarkTest00307);
router.post('/BenchmarkTest00309', require('./benchmark_test_00309').BenchmarkTest00309);
router.post('/BenchmarkTest00311', BenchmarkTest00311);
router.post('/BenchmarkTest00313', require('./benchmark_test_00313').BenchmarkTest00313);
router.post('/BenchmarkTest00317', BenchmarkTest00317);
router.post('/BenchmarkTest00319', benchmark_test_00319.BenchmarkTest00319);
router.post('/BenchmarkTest00320', BenchmarkTest00320);
router.post('/BenchmarkTest00323', require('./benchmark_test_00323').BenchmarkTest00323);
router.post('/BenchmarkTest00325', BenchmarkTest00325);
router.post('/BenchmarkTest00326', BenchmarkTest00326);
router.post('/BenchmarkTest00328', BenchmarkTest00328);
router.post('/BenchmarkTest00329', require('./benchmark_test_00329').BenchmarkTest00329);
router.post('/BenchmarkTest00331', require('./benchmark_test_00331').BenchmarkTest00331);
router.post('/BenchmarkTest00332', BenchmarkTest00332);
router.post('/BenchmarkTest00338', require('./benchmark_test_00338').BenchmarkTest00338);
router.post('/BenchmarkTest00340', require('./benchmark_test_00340').BenchmarkTest00340);
router.post('/BenchmarkTest00341', benchmark_test_00341.BenchmarkTest00341);
router.post('/BenchmarkTest00342/:id', require('./benchmark_test_00342').BenchmarkTest00342);
router.post('/BenchmarkTest00344', require('./benchmark_test_00344').BenchmarkTest00344);
router.post('/BenchmarkTest00346', benchmark_test_00346.BenchmarkTest00346);
router.post('/BenchmarkTest00349', benchmark_test_00349.BenchmarkTest00349);
router.post('/BenchmarkTest00350', BenchmarkTest00350);
router.post('/BenchmarkTest00352', require('./benchmark_test_00352').BenchmarkTest00352);
router.post('/BenchmarkTest00353', BenchmarkTest00353);
router.post('/BenchmarkTest00355', benchmark_test_00355.BenchmarkTest00355);
router.post('/BenchmarkTest00356', BenchmarkTest00356);
router.post('/BenchmarkTest00357', require('./benchmark_test_00357').BenchmarkTest00357);
router.post('/BenchmarkTest00360', BenchmarkTest00360);
const routeTable = [
  { path: '/BenchmarkTest00012', handler: require('./benchmark_test_00012').BenchmarkTest00012 },
  { path: '/BenchmarkTest00015', handler: require('./benchmark_test_00015').BenchmarkTest00015 },
  { path: '/BenchmarkTest00025', handler: require('./benchmark_test_00025').BenchmarkTest00025 },
  { path: '/BenchmarkTest00031', handler: require('./benchmark_test_00031').BenchmarkTest00031 },
  { path: '/BenchmarkTest00038', handler: require('./benchmark_test_00038').BenchmarkTest00038 },
  { path: '/BenchmarkTest00041', handler: require('./benchmark_test_00041').BenchmarkTest00041 },
  { path: '/BenchmarkTest00045', handler: require('./benchmark_test_00045').BenchmarkTest00045 },
  { path: '/BenchmarkTest00048', handler: require('./benchmark_test_00048').BenchmarkTest00048 },
  { path: '/BenchmarkTest00068/:id', handler: require('./benchmark_test_00068').BenchmarkTest00068 },
  { path: '/BenchmarkTest00096', handler: require('./benchmark_test_00096').BenchmarkTest00096 },
  { path: '/BenchmarkTest00097', handler: require('./benchmark_test_00097').BenchmarkTest00097 },
  { path: '/BenchmarkTest00098', handler: require('./benchmark_test_00098').BenchmarkTest00098 },
  { path: '/BenchmarkTest00100', handler: require('./benchmark_test_00100').BenchmarkTest00100 },
  { path: '/BenchmarkTest00101', handler: require('./benchmark_test_00101').BenchmarkTest00101 },
  { path: '/BenchmarkTest00105', handler: require('./benchmark_test_00105').BenchmarkTest00105 },
  { path: '/BenchmarkTest00107', handler: require('./benchmark_test_00107').BenchmarkTest00107 },
  { path: '/BenchmarkTest00110', handler: require('./benchmark_test_00110').BenchmarkTest00110 },
  { path: '/BenchmarkTest00124', handler: require('./benchmark_test_00124').BenchmarkTest00124 },
  { path: '/BenchmarkTest00125', handler: require('./benchmark_test_00125').BenchmarkTest00125 },
  { path: '/BenchmarkTest00128', handler: require('./benchmark_test_00128').BenchmarkTest00128 },
  { path: '/BenchmarkTest00143', handler: require('./benchmark_test_00143').BenchmarkTest00143 },
  { path: '/BenchmarkTest00147', handler: require('./benchmark_test_00147').BenchmarkTest00147 },
  { path: '/BenchmarkTest00150', handler: require('./benchmark_test_00150').BenchmarkTest00150 },
  { path: '/BenchmarkTest00151', handler: require('./benchmark_test_00151').BenchmarkTest00151 },
  { path: '/BenchmarkTest00152', handler: require('./benchmark_test_00152').BenchmarkTest00152 },
  { path: '/BenchmarkTest00155', handler: require('./benchmark_test_00155').BenchmarkTest00155 },
  { path: '/BenchmarkTest00161', handler: require('./benchmark_test_00161').BenchmarkTest00161 },
  { path: '/BenchmarkTest00164', handler: require('./benchmark_test_00164').BenchmarkTest00164 },
  { path: '/BenchmarkTest00165', handler: require('./benchmark_test_00165').BenchmarkTest00165 },
  { path: '/BenchmarkTest00172', handler: require('./benchmark_test_00172').BenchmarkTest00172 },
  { path: '/BenchmarkTest00175', handler: require('./benchmark_test_00175').BenchmarkTest00175 },
  { path: '/BenchmarkTest00176', handler: require('./benchmark_test_00176').BenchmarkTest00176 },
  { path: '/BenchmarkTest00179', handler: require('./benchmark_test_00179').BenchmarkTest00179 },
  { path: '/BenchmarkTest00182', handler: require('./benchmark_test_00182').BenchmarkTest00182 },
  { path: '/BenchmarkTest00200', handler: require('./benchmark_test_00200').BenchmarkTest00200 },
  { path: '/BenchmarkTest00203', handler: require('./benchmark_test_00203').BenchmarkTest00203 },
  { path: '/BenchmarkTest00206', handler: require('./benchmark_test_00206').BenchmarkTest00206 },
  { path: '/BenchmarkTest00207', handler: require('./benchmark_test_00207').BenchmarkTest00207 },
  { path: '/BenchmarkTest00211', handler: require('./benchmark_test_00211').BenchmarkTest00211 },
  { path: '/BenchmarkTest00217', handler: require('./benchmark_test_00217').BenchmarkTest00217 },
  { path: '/BenchmarkTest00219/:id', handler: require('./benchmark_test_00219').BenchmarkTest00219 },
  { path: '/BenchmarkTest00226', handler: require('./benchmark_test_00226').BenchmarkTest00226 },
  { path: '/BenchmarkTest00246', handler: require('./benchmark_test_00246').BenchmarkTest00246 },
  { path: '/BenchmarkTest00247', handler: require('./benchmark_test_00247').BenchmarkTest00247 },
  { path: '/BenchmarkTest00262', handler: require('./benchmark_test_00262').BenchmarkTest00262 },
  { path: '/BenchmarkTest00265', handler: require('./benchmark_test_00265').BenchmarkTest00265 },
  { path: '/BenchmarkTest00266', handler: require('./benchmark_test_00266').BenchmarkTest00266 },
  { path: '/BenchmarkTest00270', handler: require('./benchmark_test_00270').BenchmarkTest00270 },
  { path: '/BenchmarkTest00273', handler: require('./benchmark_test_00273').BenchmarkTest00273 },
  { path: '/BenchmarkTest00286', handler: require('./benchmark_test_00286').BenchmarkTest00286 },
  { path: '/BenchmarkTest00292', handler: require('./benchmark_test_00292').BenchmarkTest00292 },
  { path: '/BenchmarkTest00293', handler: require('./benchmark_test_00293').BenchmarkTest00293 },
  { path: '/BenchmarkTest00295', handler: require('./benchmark_test_00295').BenchmarkTest00295 },
  { path: '/BenchmarkTest00300', handler: require('./benchmark_test_00300').BenchmarkTest00300 },
  { path: '/BenchmarkTest00304', handler: require('./benchmark_test_00304').BenchmarkTest00304 },
  { path: '/BenchmarkTest00306', handler: require('./benchmark_test_00306').BenchmarkTest00306 },
  { path: '/BenchmarkTest00314', handler: require('./benchmark_test_00314').BenchmarkTest00314 },
  { path: '/BenchmarkTest00316', handler: require('./benchmark_test_00316').BenchmarkTest00316 },
  { path: '/BenchmarkTest00322', handler: require('./benchmark_test_00322').BenchmarkTest00322 },
  { path: '/BenchmarkTest00324', handler: require('./benchmark_test_00324').BenchmarkTest00324 },
  { path: '/BenchmarkTest00327', handler: require('./benchmark_test_00327').BenchmarkTest00327 },
  { path: '/BenchmarkTest00330', handler: require('./benchmark_test_00330').BenchmarkTest00330 },
  { path: '/BenchmarkTest00333', handler: require('./benchmark_test_00333').BenchmarkTest00333 },
  { path: '/BenchmarkTest00336/:id', handler: require('./benchmark_test_00336').BenchmarkTest00336 },
  { path: '/BenchmarkTest00337', handler: require('./benchmark_test_00337').BenchmarkTest00337 },
  { path: '/BenchmarkTest00339', handler: require('./benchmark_test_00339').BenchmarkTest00339 },
  { path: '/BenchmarkTest00343', handler: require('./benchmark_test_00343').BenchmarkTest00343 },
  { path: '/BenchmarkTest00347', handler: require('./benchmark_test_00347').BenchmarkTest00347 },
  { path: '/BenchmarkTest00348', handler: require('./benchmark_test_00348').BenchmarkTest00348 },
  { path: '/BenchmarkTest00351', handler: require('./benchmark_test_00351').BenchmarkTest00351 },
  { path: '/BenchmarkTest00354', handler: require('./benchmark_test_00354').BenchmarkTest00354 },
  { path: '/BenchmarkTest00358', handler: require('./benchmark_test_00358').BenchmarkTest00358 },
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
