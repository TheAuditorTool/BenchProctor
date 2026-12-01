const express = require('express');
const cookieParser = require('cookie-parser');
const benchmark_test_00002 = require('./benchmark_test_00002');
const { BenchmarkTest00003 } = require('./benchmark_test_00003');
const { BenchmarkTest00008 } = require('./benchmark_test_00008');
const { BenchmarkTest00009 } = require('./benchmark_test_00009');
const { BenchmarkTest00010 } = require('./benchmark_test_00010');
const { BenchmarkTest00011 } = require('./benchmark_test_00011');
const { BenchmarkTest00013 } = require('./benchmark_test_00013');
const benchmark_test_00014 = require('./benchmark_test_00014');
const benchmark_test_00015 = require('./benchmark_test_00015');
const { BenchmarkTest00017 } = require('./benchmark_test_00017');
const { BenchmarkTest00018 } = require('./benchmark_test_00018');
const { BenchmarkTest00019 } = require('./benchmark_test_00019');
const benchmark_test_00021 = require('./benchmark_test_00021');
const { BenchmarkTest00023 } = require('./benchmark_test_00023');
const { BenchmarkTest00026 } = require('./benchmark_test_00026');
const { BenchmarkTest00030 } = require('./benchmark_test_00030');
const { BenchmarkTest00031 } = require('./benchmark_test_00031');
const benchmark_test_00038 = require('./benchmark_test_00038');
const { BenchmarkTest00041 } = require('./benchmark_test_00041');
const { BenchmarkTest00042 } = require('./benchmark_test_00042');
const { BenchmarkTest00043 } = require('./benchmark_test_00043');
const { BenchmarkTest00045 } = require('./benchmark_test_00045');
const { BenchmarkTest00047 } = require('./benchmark_test_00047');
const { BenchmarkTest00053 } = require('./benchmark_test_00053');
const benchmark_test_00056 = require('./benchmark_test_00056');
const { BenchmarkTest00057 } = require('./benchmark_test_00057');
const benchmark_test_00058 = require('./benchmark_test_00058');
const { BenchmarkTest00059 } = require('./benchmark_test_00059');
const benchmark_test_00060 = require('./benchmark_test_00060');
const benchmark_test_00063 = require('./benchmark_test_00063');
const { BenchmarkTest00065 } = require('./benchmark_test_00065');
const benchmark_test_00071 = require('./benchmark_test_00071');
const { BenchmarkTest00072 } = require('./benchmark_test_00072');
const benchmark_test_00073 = require('./benchmark_test_00073');
const benchmark_test_00074 = require('./benchmark_test_00074');
const { BenchmarkTest00075 } = require('./benchmark_test_00075');
const { BenchmarkTest00078 } = require('./benchmark_test_00078');
const { BenchmarkTest00083 } = require('./benchmark_test_00083');
const { BenchmarkTest00087 } = require('./benchmark_test_00087');
const benchmark_test_00090 = require('./benchmark_test_00090');
const { BenchmarkTest00096 } = require('./benchmark_test_00096');
const { BenchmarkTest00097 } = require('./benchmark_test_00097');
const benchmark_test_00104 = require('./benchmark_test_00104');
const benchmark_test_00107 = require('./benchmark_test_00107');
const benchmark_test_00111 = require('./benchmark_test_00111');
const benchmark_test_00112 = require('./benchmark_test_00112');
const benchmark_test_00113 = require('./benchmark_test_00113');
const { BenchmarkTest00118 } = require('./benchmark_test_00118');
const benchmark_test_00119 = require('./benchmark_test_00119');
const benchmark_test_00121 = require('./benchmark_test_00121');
const benchmark_test_00124 = require('./benchmark_test_00124');
const benchmark_test_00127 = require('./benchmark_test_00127');
const { BenchmarkTest00129 } = require('./benchmark_test_00129');
const benchmark_test_00135 = require('./benchmark_test_00135');
const benchmark_test_00137 = require('./benchmark_test_00137');
const { BenchmarkTest00138 } = require('./benchmark_test_00138');
const benchmark_test_00139 = require('./benchmark_test_00139');
const { BenchmarkTest00141 } = require('./benchmark_test_00141');
const benchmark_test_00144 = require('./benchmark_test_00144');
const benchmark_test_00146 = require('./benchmark_test_00146');
const { BenchmarkTest00147 } = require('./benchmark_test_00147');
const { BenchmarkTest00148 } = require('./benchmark_test_00148');
const { BenchmarkTest00154 } = require('./benchmark_test_00154');
const benchmark_test_00156 = require('./benchmark_test_00156');
const benchmark_test_00157 = require('./benchmark_test_00157');
const benchmark_test_00166 = require('./benchmark_test_00166');
const { BenchmarkTest00167 } = require('./benchmark_test_00167');
const benchmark_test_00168 = require('./benchmark_test_00168');
const benchmark_test_00174 = require('./benchmark_test_00174');
const { BenchmarkTest00175 } = require('./benchmark_test_00175');
const benchmark_test_00177 = require('./benchmark_test_00177');
const { BenchmarkTest00179 } = require('./benchmark_test_00179');
const benchmark_test_00182 = require('./benchmark_test_00182');
const { BenchmarkTest00183 } = require('./benchmark_test_00183');
const benchmark_test_00184 = require('./benchmark_test_00184');
const { BenchmarkTest00185 } = require('./benchmark_test_00185');
const { BenchmarkTest00186 } = require('./benchmark_test_00186');
const { BenchmarkTest00190 } = require('./benchmark_test_00190');
const { BenchmarkTest00192 } = require('./benchmark_test_00192');
const { BenchmarkTest00197 } = require('./benchmark_test_00197');
const { BenchmarkTest00198 } = require('./benchmark_test_00198');
const { BenchmarkTest00202 } = require('./benchmark_test_00202');
const benchmark_test_00203 = require('./benchmark_test_00203');
const { BenchmarkTest00204 } = require('./benchmark_test_00204');
const { BenchmarkTest00207 } = require('./benchmark_test_00207');
const { BenchmarkTest00209 } = require('./benchmark_test_00209');
const benchmark_test_00212 = require('./benchmark_test_00212');
const { BenchmarkTest00216 } = require('./benchmark_test_00216');
const benchmark_test_00217 = require('./benchmark_test_00217');
const benchmark_test_00221 = require('./benchmark_test_00221');
const benchmark_test_00225 = require('./benchmark_test_00225');
const { BenchmarkTest00229 } = require('./benchmark_test_00229');
const benchmark_test_00233 = require('./benchmark_test_00233');
const { BenchmarkTest00234 } = require('./benchmark_test_00234');
const { BenchmarkTest00235 } = require('./benchmark_test_00235');
const { BenchmarkTest00236 } = require('./benchmark_test_00236');
const benchmark_test_00249 = require('./benchmark_test_00249');
const { BenchmarkTest00250 } = require('./benchmark_test_00250');
const { BenchmarkTest00253 } = require('./benchmark_test_00253');
const benchmark_test_00254 = require('./benchmark_test_00254');
const { BenchmarkTest00256 } = require('./benchmark_test_00256');
const benchmark_test_00260 = require('./benchmark_test_00260');
const { BenchmarkTest00261 } = require('./benchmark_test_00261');
const { BenchmarkTest00263 } = require('./benchmark_test_00263');
const benchmark_test_00264 = require('./benchmark_test_00264');
const benchmark_test_00265 = require('./benchmark_test_00265');
const benchmark_test_00267 = require('./benchmark_test_00267');
const { BenchmarkTest00269 } = require('./benchmark_test_00269');
const { BenchmarkTest00272 } = require('./benchmark_test_00272');
const benchmark_test_00273 = require('./benchmark_test_00273');
const benchmark_test_00281 = require('./benchmark_test_00281');
const benchmark_test_00285 = require('./benchmark_test_00285');
const { BenchmarkTest00286 } = require('./benchmark_test_00286');
const { BenchmarkTest00287 } = require('./benchmark_test_00287');
const benchmark_test_00288 = require('./benchmark_test_00288');
const { BenchmarkTest00290 } = require('./benchmark_test_00290');
const { BenchmarkTest00293 } = require('./benchmark_test_00293');
const benchmark_test_00297 = require('./benchmark_test_00297');
const { BenchmarkTest00300 } = require('./benchmark_test_00300');
const benchmark_test_00302 = require('./benchmark_test_00302');
const { BenchmarkTest00307 } = require('./benchmark_test_00307');
const benchmark_test_00309 = require('./benchmark_test_00309');
const benchmark_test_00314 = require('./benchmark_test_00314');
const benchmark_test_00316 = require('./benchmark_test_00316');
const { BenchmarkTest00322 } = require('./benchmark_test_00322');
const benchmark_test_00323 = require('./benchmark_test_00323');
const benchmark_test_00326 = require('./benchmark_test_00326');
const benchmark_test_00327 = require('./benchmark_test_00327');
const benchmark_test_00331 = require('./benchmark_test_00331');
const { BenchmarkTest00335 } = require('./benchmark_test_00335');
const benchmark_test_00336 = require('./benchmark_test_00336');
const benchmark_test_00338 = require('./benchmark_test_00338');
const benchmark_test_00341 = require('./benchmark_test_00341');
const { BenchmarkTest00344 } = require('./benchmark_test_00344');
const benchmark_test_00348 = require('./benchmark_test_00348');
const benchmark_test_00349 = require('./benchmark_test_00349');
const benchmark_test_00350 = require('./benchmark_test_00350');
const benchmark_test_00351 = require('./benchmark_test_00351');
const benchmark_test_00353 = require('./benchmark_test_00353');
const benchmark_test_00354 = require('./benchmark_test_00354');
const benchmark_test_00355 = require('./benchmark_test_00355');
const { BenchmarkTest00356 } = require('./benchmark_test_00356');
const benchmark_test_00359 = require('./benchmark_test_00359');
const benchmark_test_00360 = require('./benchmark_test_00360');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text({ type: ['text/*', '*/xml', 'application/xml'] }));
app.use(cookieParser());
const securityHeaders = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
};
app.use(securityHeaders);
app.post('/BenchmarkTest00002', benchmark_test_00002.BenchmarkTest00002);
app.post('/BenchmarkTest00003', BenchmarkTest00003);
app.post('/BenchmarkTest00004', require('./benchmark_test_00004').BenchmarkTest00004);
app.post('/BenchmarkTest00005', require('./benchmark_test_00005').BenchmarkTest00005);
app.post('/BenchmarkTest00008', BenchmarkTest00008);
app.post('/BenchmarkTest00009', BenchmarkTest00009);
app.post('/BenchmarkTest00010', BenchmarkTest00010);
app.post('/BenchmarkTest00011', BenchmarkTest00011);
app.post('/BenchmarkTest00013', BenchmarkTest00013);
app.post('/BenchmarkTest00014/:id', benchmark_test_00014.BenchmarkTest00014);
app.post('/BenchmarkTest00015', benchmark_test_00015.BenchmarkTest00015);
app.post('/BenchmarkTest00017', BenchmarkTest00017);
app.post('/BenchmarkTest00018', BenchmarkTest00018);
app.post('/BenchmarkTest00019', BenchmarkTest00019);
app.post('/BenchmarkTest00020', require('./benchmark_test_00020').BenchmarkTest00020);
app.post('/BenchmarkTest00021', benchmark_test_00021.BenchmarkTest00021);
app.post('/BenchmarkTest00022', require('./benchmark_test_00022').BenchmarkTest00022);
app.post('/BenchmarkTest00023', BenchmarkTest00023);
app.post('/BenchmarkTest00026', BenchmarkTest00026);
app.post('/BenchmarkTest00030', BenchmarkTest00030);
app.post('/BenchmarkTest00031', BenchmarkTest00031);
app.post('/BenchmarkTest00035', require('./benchmark_test_00035').BenchmarkTest00035);
app.post('/BenchmarkTest00038', benchmark_test_00038.BenchmarkTest00038);
app.post('/BenchmarkTest00041', BenchmarkTest00041);
app.post('/BenchmarkTest00042', BenchmarkTest00042);
app.post('/BenchmarkTest00043', BenchmarkTest00043);
app.post('/BenchmarkTest00045', BenchmarkTest00045);
app.post('/BenchmarkTest00047/:id', BenchmarkTest00047);
app.post('/BenchmarkTest00050', require('./benchmark_test_00050').BenchmarkTest00050);
app.post('/BenchmarkTest00051', require('./benchmark_test_00051').BenchmarkTest00051);
app.post('/BenchmarkTest00052', require('./benchmark_test_00052').BenchmarkTest00052);
app.post('/BenchmarkTest00053', BenchmarkTest00053);
app.post('/BenchmarkTest00056', benchmark_test_00056.BenchmarkTest00056);
app.post('/BenchmarkTest00057', BenchmarkTest00057);
app.post('/BenchmarkTest00058', benchmark_test_00058.BenchmarkTest00058);
app.post('/BenchmarkTest00059', BenchmarkTest00059);
app.post('/BenchmarkTest00060/:id', benchmark_test_00060.BenchmarkTest00060);
app.post('/BenchmarkTest00063', benchmark_test_00063.BenchmarkTest00063);
app.post('/BenchmarkTest00065', BenchmarkTest00065);
app.post('/BenchmarkTest00066', require('./benchmark_test_00066').BenchmarkTest00066);
app.post('/BenchmarkTest00067', require('./benchmark_test_00067').BenchmarkTest00067);
app.post('/BenchmarkTest00071', benchmark_test_00071.BenchmarkTest00071);
app.post('/BenchmarkTest00072', BenchmarkTest00072);
app.post('/BenchmarkTest00073', benchmark_test_00073.BenchmarkTest00073);
app.post('/BenchmarkTest00074', benchmark_test_00074.BenchmarkTest00074);
app.post('/BenchmarkTest00075', BenchmarkTest00075);
app.post('/BenchmarkTest00076', require('./benchmark_test_00076').BenchmarkTest00076);
app.post('/BenchmarkTest00077', require('./benchmark_test_00077').BenchmarkTest00077);
app.post('/BenchmarkTest00078', BenchmarkTest00078);
app.post('/BenchmarkTest00080', require('./benchmark_test_00080').BenchmarkTest00080);
app.post('/BenchmarkTest00082', require('./benchmark_test_00082').BenchmarkTest00082);
app.post('/BenchmarkTest00083', BenchmarkTest00083);
app.post('/BenchmarkTest00085', require('./benchmark_test_00085').BenchmarkTest00085);
app.post('/BenchmarkTest00087', BenchmarkTest00087);
app.post('/BenchmarkTest00090', benchmark_test_00090.BenchmarkTest00090);
app.post('/BenchmarkTest00096', BenchmarkTest00096);
app.post('/BenchmarkTest00097', BenchmarkTest00097);
app.post('/BenchmarkTest00098', require('./benchmark_test_00098').BenchmarkTest00098);
app.post('/BenchmarkTest00100', require('./benchmark_test_00100').BenchmarkTest00100);
app.post('/BenchmarkTest00101', require('./benchmark_test_00101').BenchmarkTest00101);
app.post('/BenchmarkTest00103', require('./benchmark_test_00103').BenchmarkTest00103);
app.post('/BenchmarkTest00104', benchmark_test_00104.BenchmarkTest00104);
app.post('/BenchmarkTest00107', benchmark_test_00107.BenchmarkTest00107);
app.post('/BenchmarkTest00110', require('./benchmark_test_00110').BenchmarkTest00110);
app.post('/BenchmarkTest00111/:id', benchmark_test_00111.BenchmarkTest00111);
app.post('/BenchmarkTest00112', benchmark_test_00112.BenchmarkTest00112);
app.post('/BenchmarkTest00113', benchmark_test_00113.BenchmarkTest00113);
app.post('/BenchmarkTest00115', require('./benchmark_test_00115').BenchmarkTest00115);
app.post('/BenchmarkTest00118', BenchmarkTest00118);
app.post('/BenchmarkTest00119', benchmark_test_00119.BenchmarkTest00119);
app.post('/BenchmarkTest00121', benchmark_test_00121.BenchmarkTest00121);
app.post('/BenchmarkTest00124', benchmark_test_00124.BenchmarkTest00124);
app.post('/BenchmarkTest00126', require('./benchmark_test_00126').BenchmarkTest00126);
app.post('/BenchmarkTest00127/:id', benchmark_test_00127.BenchmarkTest00127);
app.post('/BenchmarkTest00128', require('./benchmark_test_00128').BenchmarkTest00128);
app.post('/BenchmarkTest00129', BenchmarkTest00129);
app.post('/BenchmarkTest00130', require('./benchmark_test_00130').BenchmarkTest00130);
app.post('/BenchmarkTest00132', require('./benchmark_test_00132').BenchmarkTest00132);
app.post('/BenchmarkTest00134', require('./benchmark_test_00134').BenchmarkTest00134);
app.post('/BenchmarkTest00135', benchmark_test_00135.BenchmarkTest00135);
app.post('/BenchmarkTest00137', benchmark_test_00137.BenchmarkTest00137);
app.post('/BenchmarkTest00138', BenchmarkTest00138);
app.post('/BenchmarkTest00139', benchmark_test_00139.BenchmarkTest00139);
app.post('/BenchmarkTest00141', BenchmarkTest00141);
app.post('/BenchmarkTest00144/:id', benchmark_test_00144.BenchmarkTest00144);
app.post('/BenchmarkTest00146', benchmark_test_00146.BenchmarkTest00146);
app.post('/BenchmarkTest00147', BenchmarkTest00147);
app.post('/BenchmarkTest00148', BenchmarkTest00148);
app.post('/BenchmarkTest00154', BenchmarkTest00154);
app.post('/BenchmarkTest00156', benchmark_test_00156.BenchmarkTest00156);
app.post('/BenchmarkTest00157', benchmark_test_00157.BenchmarkTest00157);
app.post('/BenchmarkTest00160', require('./benchmark_test_00160').BenchmarkTest00160);
app.post('/BenchmarkTest00163', require('./benchmark_test_00163').BenchmarkTest00163);
app.post('/BenchmarkTest00166/:id', benchmark_test_00166.BenchmarkTest00166);
app.post('/BenchmarkTest00167', BenchmarkTest00167);
app.post('/BenchmarkTest00168', benchmark_test_00168.BenchmarkTest00168);
app.post('/BenchmarkTest00169/:id', require('./benchmark_test_00169').BenchmarkTest00169);
app.post('/BenchmarkTest00171', require('./benchmark_test_00171').BenchmarkTest00171);
app.post('/BenchmarkTest00174', benchmark_test_00174.BenchmarkTest00174);
app.post('/BenchmarkTest00175', BenchmarkTest00175);
app.post('/BenchmarkTest00177', benchmark_test_00177.BenchmarkTest00177);
app.post('/BenchmarkTest00178', require('./benchmark_test_00178').BenchmarkTest00178);
app.post('/BenchmarkTest00179', BenchmarkTest00179);
app.post('/BenchmarkTest00182', benchmark_test_00182.BenchmarkTest00182);
app.post('/BenchmarkTest00183', BenchmarkTest00183);
app.post('/BenchmarkTest00184', benchmark_test_00184.BenchmarkTest00184);
app.post('/BenchmarkTest00185/:id', BenchmarkTest00185);
app.post('/BenchmarkTest00186', BenchmarkTest00186);
app.post('/BenchmarkTest00187', require('./benchmark_test_00187').BenchmarkTest00187);
app.post('/BenchmarkTest00190', BenchmarkTest00190);
app.post('/BenchmarkTest00191', require('./benchmark_test_00191').BenchmarkTest00191);
app.post('/BenchmarkTest00192', BenchmarkTest00192);
app.post('/BenchmarkTest00193', require('./benchmark_test_00193').BenchmarkTest00193);
app.post('/BenchmarkTest00195', require('./benchmark_test_00195').BenchmarkTest00195);
app.post('/BenchmarkTest00197', BenchmarkTest00197);
app.post('/BenchmarkTest00198', BenchmarkTest00198);
app.post('/BenchmarkTest00201', require('./benchmark_test_00201').BenchmarkTest00201);
app.post('/BenchmarkTest00202', BenchmarkTest00202);
app.post('/BenchmarkTest00203', benchmark_test_00203.BenchmarkTest00203);
app.post('/BenchmarkTest00204', BenchmarkTest00204);
app.post('/BenchmarkTest00205', require('./benchmark_test_00205').BenchmarkTest00205);
app.post('/BenchmarkTest00207', BenchmarkTest00207);
app.post('/BenchmarkTest00208', require('./benchmark_test_00208').BenchmarkTest00208);
app.post('/BenchmarkTest00209', BenchmarkTest00209);
app.post('/BenchmarkTest00212', benchmark_test_00212.BenchmarkTest00212);
app.post('/BenchmarkTest00213', require('./benchmark_test_00213').BenchmarkTest00213);
app.post('/BenchmarkTest00216', BenchmarkTest00216);
app.post('/BenchmarkTest00217', benchmark_test_00217.BenchmarkTest00217);
app.post('/BenchmarkTest00221', benchmark_test_00221.BenchmarkTest00221);
app.post('/BenchmarkTest00224/:id', require('./benchmark_test_00224').BenchmarkTest00224);
app.post('/BenchmarkTest00225', benchmark_test_00225.BenchmarkTest00225);
app.post('/BenchmarkTest00228', require('./benchmark_test_00228').BenchmarkTest00228);
app.post('/BenchmarkTest00229', BenchmarkTest00229);
app.post('/BenchmarkTest00230', require('./benchmark_test_00230').BenchmarkTest00230);
app.post('/BenchmarkTest00233', benchmark_test_00233.BenchmarkTest00233);
app.post('/BenchmarkTest00234', BenchmarkTest00234);
app.post('/BenchmarkTest00235', BenchmarkTest00235);
app.post('/BenchmarkTest00236', BenchmarkTest00236);
app.post('/BenchmarkTest00237', require('./benchmark_test_00237').BenchmarkTest00237);
app.post('/BenchmarkTest00241', require('./benchmark_test_00241').BenchmarkTest00241);
app.post('/BenchmarkTest00243', require('./benchmark_test_00243').BenchmarkTest00243);
app.post('/BenchmarkTest00246', require('./benchmark_test_00246').BenchmarkTest00246);
app.post('/BenchmarkTest00247', require('./benchmark_test_00247').BenchmarkTest00247);
app.post('/BenchmarkTest00249', benchmark_test_00249.BenchmarkTest00249);
app.post('/BenchmarkTest00250', BenchmarkTest00250);
app.post('/BenchmarkTest00253', BenchmarkTest00253);
app.post('/BenchmarkTest00254', benchmark_test_00254.BenchmarkTest00254);
app.post('/BenchmarkTest00256', BenchmarkTest00256);
app.post('/BenchmarkTest00258', require('./benchmark_test_00258').BenchmarkTest00258);
app.post('/BenchmarkTest00259', require('./benchmark_test_00259').BenchmarkTest00259);
app.post('/BenchmarkTest00260', benchmark_test_00260.BenchmarkTest00260);
app.post('/BenchmarkTest00261', BenchmarkTest00261);
app.post('/BenchmarkTest00262', require('./benchmark_test_00262').BenchmarkTest00262);
app.post('/BenchmarkTest00263', BenchmarkTest00263);
app.post('/BenchmarkTest00264/:id', benchmark_test_00264.BenchmarkTest00264);
app.post('/BenchmarkTest00265', benchmark_test_00265.BenchmarkTest00265);
app.post('/BenchmarkTest00267', benchmark_test_00267.BenchmarkTest00267);
app.post('/BenchmarkTest00269', BenchmarkTest00269);
app.post('/BenchmarkTest00272', BenchmarkTest00272);
app.post('/BenchmarkTest00273', benchmark_test_00273.BenchmarkTest00273);
app.post('/BenchmarkTest00278', require('./benchmark_test_00278').BenchmarkTest00278);
app.post('/BenchmarkTest00281', benchmark_test_00281.BenchmarkTest00281);
app.post('/BenchmarkTest00284', require('./benchmark_test_00284').BenchmarkTest00284);
app.post('/BenchmarkTest00285/:id', benchmark_test_00285.BenchmarkTest00285);
app.post('/BenchmarkTest00286', BenchmarkTest00286);
app.post('/BenchmarkTest00287', BenchmarkTest00287);
app.post('/BenchmarkTest00288', benchmark_test_00288.BenchmarkTest00288);
app.post('/BenchmarkTest00289', require('./benchmark_test_00289').BenchmarkTest00289);
app.post('/BenchmarkTest00290', BenchmarkTest00290);
app.post('/BenchmarkTest00291', require('./benchmark_test_00291').BenchmarkTest00291);
app.post('/BenchmarkTest00293', BenchmarkTest00293);
app.post('/BenchmarkTest00297', benchmark_test_00297.BenchmarkTest00297);
app.post('/BenchmarkTest00300', BenchmarkTest00300);
app.post('/BenchmarkTest00302', benchmark_test_00302.BenchmarkTest00302);
app.post('/BenchmarkTest00303', require('./benchmark_test_00303').BenchmarkTest00303);
app.post('/BenchmarkTest00305/:id', require('./benchmark_test_00305').BenchmarkTest00305);
app.post('/BenchmarkTest00306/:id', require('./benchmark_test_00306').BenchmarkTest00306);
app.post('/BenchmarkTest00307', BenchmarkTest00307);
app.post('/BenchmarkTest00309/:id', benchmark_test_00309.BenchmarkTest00309);
app.post('/BenchmarkTest00310', require('./benchmark_test_00310').BenchmarkTest00310);
app.post('/BenchmarkTest00311', require('./benchmark_test_00311').BenchmarkTest00311);
app.post('/BenchmarkTest00312', require('./benchmark_test_00312').BenchmarkTest00312);
app.post('/BenchmarkTest00314', benchmark_test_00314.BenchmarkTest00314);
app.post('/BenchmarkTest00316', benchmark_test_00316.BenchmarkTest00316);
app.post('/BenchmarkTest00317', require('./benchmark_test_00317').BenchmarkTest00317);
app.post('/BenchmarkTest00320', require('./benchmark_test_00320').BenchmarkTest00320);
app.post('/BenchmarkTest00321', require('./benchmark_test_00321').BenchmarkTest00321);
app.post('/BenchmarkTest00322', BenchmarkTest00322);
app.post('/BenchmarkTest00323', benchmark_test_00323.BenchmarkTest00323);
app.post('/BenchmarkTest00324', require('./benchmark_test_00324').BenchmarkTest00324);
app.post('/BenchmarkTest00326', benchmark_test_00326.BenchmarkTest00326);
app.post('/BenchmarkTest00327', benchmark_test_00327.BenchmarkTest00327);
app.post('/BenchmarkTest00328', require('./benchmark_test_00328').BenchmarkTest00328);
app.post('/BenchmarkTest00329', require('./benchmark_test_00329').BenchmarkTest00329);
app.post('/BenchmarkTest00331', benchmark_test_00331.BenchmarkTest00331);
app.post('/BenchmarkTest00334', require('./benchmark_test_00334').BenchmarkTest00334);
app.post('/BenchmarkTest00335', BenchmarkTest00335);
app.post('/BenchmarkTest00336', benchmark_test_00336.BenchmarkTest00336);
app.post('/BenchmarkTest00338', benchmark_test_00338.BenchmarkTest00338);
app.post('/BenchmarkTest00340', require('./benchmark_test_00340').BenchmarkTest00340);
app.post('/BenchmarkTest00341', benchmark_test_00341.BenchmarkTest00341);
app.post('/BenchmarkTest00343', require('./benchmark_test_00343').BenchmarkTest00343);
app.post('/BenchmarkTest00344/:id', BenchmarkTest00344);
app.post('/BenchmarkTest00346', require('./benchmark_test_00346').BenchmarkTest00346);
app.post('/BenchmarkTest00348', benchmark_test_00348.BenchmarkTest00348);
app.post('/BenchmarkTest00349', benchmark_test_00349.BenchmarkTest00349);
app.post('/BenchmarkTest00350', benchmark_test_00350.BenchmarkTest00350);
app.post('/BenchmarkTest00351', benchmark_test_00351.BenchmarkTest00351);
app.post('/BenchmarkTest00352', require('./benchmark_test_00352').BenchmarkTest00352);
app.post('/BenchmarkTest00353', benchmark_test_00353.BenchmarkTest00353);
app.post('/BenchmarkTest00354', benchmark_test_00354.BenchmarkTest00354);
app.post('/BenchmarkTest00355', benchmark_test_00355.BenchmarkTest00355);
app.post('/BenchmarkTest00356', BenchmarkTest00356);
app.post('/BenchmarkTest00357', require('./benchmark_test_00357').BenchmarkTest00357);
app.post('/BenchmarkTest00359', benchmark_test_00359.BenchmarkTest00359);
app.post('/BenchmarkTest00360', benchmark_test_00360.BenchmarkTest00360);
const routeTable = [
  { path: '/BenchmarkTest00001', handler: require('./benchmark_test_00001').BenchmarkTest00001 },
  { path: '/BenchmarkTest00027/:id', handler: require('./benchmark_test_00027').BenchmarkTest00027 },
  { path: '/BenchmarkTest00033', handler: require('./benchmark_test_00033').BenchmarkTest00033 },
  { path: '/BenchmarkTest00040', handler: require('./benchmark_test_00040').BenchmarkTest00040 },
  { path: '/BenchmarkTest00044', handler: require('./benchmark_test_00044').BenchmarkTest00044 },
  { path: '/BenchmarkTest00046', handler: require('./benchmark_test_00046').BenchmarkTest00046 },
  { path: '/BenchmarkTest00049', handler: require('./benchmark_test_00049').BenchmarkTest00049 },
  { path: '/BenchmarkTest00055', handler: require('./benchmark_test_00055').BenchmarkTest00055 },
  { path: '/BenchmarkTest00061', handler: require('./benchmark_test_00061').BenchmarkTest00061 },
  { path: '/BenchmarkTest00068', handler: require('./benchmark_test_00068').BenchmarkTest00068 },
  { path: '/BenchmarkTest00069', handler: require('./benchmark_test_00069').BenchmarkTest00069 },
  { path: '/BenchmarkTest00070', handler: require('./benchmark_test_00070').BenchmarkTest00070 },
  { path: '/BenchmarkTest00079', handler: require('./benchmark_test_00079').BenchmarkTest00079 },
  { path: '/BenchmarkTest00081', handler: require('./benchmark_test_00081').BenchmarkTest00081 },
  { path: '/BenchmarkTest00086', handler: require('./benchmark_test_00086').BenchmarkTest00086 },
  { path: '/BenchmarkTest00092', handler: require('./benchmark_test_00092').BenchmarkTest00092 },
  { path: '/BenchmarkTest00095', handler: require('./benchmark_test_00095').BenchmarkTest00095 },
  { path: '/BenchmarkTest00102', handler: require('./benchmark_test_00102').BenchmarkTest00102 },
  { path: '/BenchmarkTest00105/:id', handler: require('./benchmark_test_00105').BenchmarkTest00105 },
  { path: '/BenchmarkTest00108/:id', handler: require('./benchmark_test_00108').BenchmarkTest00108 },
  { path: '/BenchmarkTest00117', handler: require('./benchmark_test_00117').BenchmarkTest00117 },
  { path: '/BenchmarkTest00120', handler: require('./benchmark_test_00120').BenchmarkTest00120 },
  { path: '/BenchmarkTest00122', handler: require('./benchmark_test_00122').BenchmarkTest00122 },
  { path: '/BenchmarkTest00131', handler: require('./benchmark_test_00131').BenchmarkTest00131 },
  { path: '/BenchmarkTest00133', handler: require('./benchmark_test_00133').BenchmarkTest00133 },
  { path: '/BenchmarkTest00136', handler: require('./benchmark_test_00136').BenchmarkTest00136 },
  { path: '/BenchmarkTest00140', handler: require('./benchmark_test_00140').BenchmarkTest00140 },
  { path: '/BenchmarkTest00149', handler: require('./benchmark_test_00149').BenchmarkTest00149 },
  { path: '/BenchmarkTest00150/:id', handler: require('./benchmark_test_00150').BenchmarkTest00150 },
  { path: '/BenchmarkTest00153', handler: require('./benchmark_test_00153').BenchmarkTest00153 },
  { path: '/BenchmarkTest00155', handler: require('./benchmark_test_00155').BenchmarkTest00155 },
  { path: '/BenchmarkTest00162', handler: require('./benchmark_test_00162').BenchmarkTest00162 },
  { path: '/BenchmarkTest00164', handler: require('./benchmark_test_00164').BenchmarkTest00164 },
  { path: '/BenchmarkTest00165', handler: require('./benchmark_test_00165').BenchmarkTest00165 },
  { path: '/BenchmarkTest00172', handler: require('./benchmark_test_00172').BenchmarkTest00172 },
  { path: '/BenchmarkTest00173', handler: require('./benchmark_test_00173').BenchmarkTest00173 },
  { path: '/BenchmarkTest00176', handler: require('./benchmark_test_00176').BenchmarkTest00176 },
  { path: '/BenchmarkTest00180', handler: require('./benchmark_test_00180').BenchmarkTest00180 },
  { path: '/BenchmarkTest00194', handler: require('./benchmark_test_00194').BenchmarkTest00194 },
  { path: '/BenchmarkTest00196', handler: require('./benchmark_test_00196').BenchmarkTest00196 },
  { path: '/BenchmarkTest00206', handler: require('./benchmark_test_00206').BenchmarkTest00206 },
  { path: '/BenchmarkTest00210', handler: require('./benchmark_test_00210').BenchmarkTest00210 },
  { path: '/BenchmarkTest00211', handler: require('./benchmark_test_00211').BenchmarkTest00211 },
  { path: '/BenchmarkTest00214', handler: require('./benchmark_test_00214').BenchmarkTest00214 },
  { path: '/BenchmarkTest00219', handler: require('./benchmark_test_00219').BenchmarkTest00219 },
  { path: '/BenchmarkTest00226', handler: require('./benchmark_test_00226').BenchmarkTest00226 },
  { path: '/BenchmarkTest00227', handler: require('./benchmark_test_00227').BenchmarkTest00227 },
  { path: '/BenchmarkTest00231', handler: require('./benchmark_test_00231').BenchmarkTest00231 },
  { path: '/BenchmarkTest00238', handler: require('./benchmark_test_00238').BenchmarkTest00238 },
  { path: '/BenchmarkTest00240', handler: require('./benchmark_test_00240').BenchmarkTest00240 },
  { path: '/BenchmarkTest00242', handler: require('./benchmark_test_00242').BenchmarkTest00242 },
  { path: '/BenchmarkTest00244', handler: require('./benchmark_test_00244').BenchmarkTest00244 },
  { path: '/BenchmarkTest00252', handler: require('./benchmark_test_00252').BenchmarkTest00252 },
  { path: '/BenchmarkTest00268', handler: require('./benchmark_test_00268').BenchmarkTest00268 },
  { path: '/BenchmarkTest00271', handler: require('./benchmark_test_00271').BenchmarkTest00271 },
  { path: '/BenchmarkTest00276', handler: require('./benchmark_test_00276').BenchmarkTest00276 },
  { path: '/BenchmarkTest00277', handler: require('./benchmark_test_00277').BenchmarkTest00277 },
  { path: '/BenchmarkTest00280', handler: require('./benchmark_test_00280').BenchmarkTest00280 },
  { path: '/BenchmarkTest00282', handler: require('./benchmark_test_00282').BenchmarkTest00282 },
  { path: '/BenchmarkTest00298', handler: require('./benchmark_test_00298').BenchmarkTest00298 },
  { path: '/BenchmarkTest00299', handler: require('./benchmark_test_00299').BenchmarkTest00299 },
  { path: '/BenchmarkTest00301', handler: require('./benchmark_test_00301').BenchmarkTest00301 },
  { path: '/BenchmarkTest00313', handler: require('./benchmark_test_00313').BenchmarkTest00313 },
  { path: '/BenchmarkTest00315/:id', handler: require('./benchmark_test_00315').BenchmarkTest00315 },
  { path: '/BenchmarkTest00318', handler: require('./benchmark_test_00318').BenchmarkTest00318 },
  { path: '/BenchmarkTest00319', handler: require('./benchmark_test_00319').BenchmarkTest00319 },
  { path: '/BenchmarkTest00325', handler: require('./benchmark_test_00325').BenchmarkTest00325 },
  { path: '/BenchmarkTest00332', handler: require('./benchmark_test_00332').BenchmarkTest00332 },
  { path: '/BenchmarkTest00333', handler: require('./benchmark_test_00333').BenchmarkTest00333 },
  { path: '/BenchmarkTest00339', handler: require('./benchmark_test_00339').BenchmarkTest00339 },
  { path: '/BenchmarkTest00345/:id', handler: require('./benchmark_test_00345').BenchmarkTest00345 },
  { path: '/BenchmarkTest00347', handler: require('./benchmark_test_00347').BenchmarkTest00347 },
];
for (const route of routeTable) {
  app.post(route.path, route.handler);
}
app.use(require('./router_1'));
app.use(require('./router_2'));
app.use(require('./router_3'));
app.use((err, req, res, next) => {
  res.status(500).json({ error: 'internal' });
});
module.exports = app;
