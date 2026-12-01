const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const { BenchmarkTest00001 } = require('./benchmark_test_00001');
const benchmark_test_00002 = require('./benchmark_test_00002');
const { BenchmarkTest00003 } = require('./benchmark_test_00003');
const { BenchmarkTest00004 } = require('./benchmark_test_00004');
const { BenchmarkTest00012 } = require('./benchmark_test_00012');
const { BenchmarkTest00014 } = require('./benchmark_test_00014');
const { BenchmarkTest00026 } = require('./benchmark_test_00026');
const benchmark_test_00030 = require('./benchmark_test_00030');
const { BenchmarkTest00031 } = require('./benchmark_test_00031');
const benchmark_test_00032 = require('./benchmark_test_00032');
const { BenchmarkTest00033 } = require('./benchmark_test_00033');
const benchmark_test_00034 = require('./benchmark_test_00034');
const benchmark_test_00037 = require('./benchmark_test_00037');
const { BenchmarkTest00038 } = require('./benchmark_test_00038');
const benchmark_test_00040 = require('./benchmark_test_00040');
const { BenchmarkTest00041 } = require('./benchmark_test_00041');
const { BenchmarkTest00044 } = require('./benchmark_test_00044');
const { BenchmarkTest00045 } = require('./benchmark_test_00045');
const { BenchmarkTest00048 } = require('./benchmark_test_00048');
const benchmark_test_00054 = require('./benchmark_test_00054');
const benchmark_test_00061 = require('./benchmark_test_00061');
const benchmark_test_00064 = require('./benchmark_test_00064');
const benchmark_test_00065 = require('./benchmark_test_00065');
const benchmark_test_00066 = require('./benchmark_test_00066');
const benchmark_test_00069 = require('./benchmark_test_00069');
const { BenchmarkTest00070 } = require('./benchmark_test_00070');
const { BenchmarkTest00075 } = require('./benchmark_test_00075');
const { BenchmarkTest00077 } = require('./benchmark_test_00077');
const { BenchmarkTest00078 } = require('./benchmark_test_00078');
const benchmark_test_00082 = require('./benchmark_test_00082');
const benchmark_test_00083 = require('./benchmark_test_00083');
const benchmark_test_00084 = require('./benchmark_test_00084');
const { BenchmarkTest00089 } = require('./benchmark_test_00089');
const benchmark_test_00090 = require('./benchmark_test_00090');
const { BenchmarkTest00091 } = require('./benchmark_test_00091');
const { BenchmarkTest00092 } = require('./benchmark_test_00092');
const benchmark_test_00094 = require('./benchmark_test_00094');
const benchmark_test_00095 = require('./benchmark_test_00095');
const { BenchmarkTest00096 } = require('./benchmark_test_00096');
const benchmark_test_00099 = require('./benchmark_test_00099');
const { BenchmarkTest00100 } = require('./benchmark_test_00100');
const benchmark_test_00104 = require('./benchmark_test_00104');
const { BenchmarkTest00105 } = require('./benchmark_test_00105');
const benchmark_test_00111 = require('./benchmark_test_00111');
const { BenchmarkTest00119 } = require('./benchmark_test_00119');
const benchmark_test_00122 = require('./benchmark_test_00122');
const benchmark_test_00124 = require('./benchmark_test_00124');
const { BenchmarkTest00126 } = require('./benchmark_test_00126');
const benchmark_test_00131 = require('./benchmark_test_00131');
const { BenchmarkTest00132 } = require('./benchmark_test_00132');
const { BenchmarkTest00133 } = require('./benchmark_test_00133');
const benchmark_test_00136 = require('./benchmark_test_00136');
const { BenchmarkTest00137 } = require('./benchmark_test_00137');
const { BenchmarkTest00139 } = require('./benchmark_test_00139');
const benchmark_test_00141 = require('./benchmark_test_00141');
const { BenchmarkTest00142 } = require('./benchmark_test_00142');
const benchmark_test_00143 = require('./benchmark_test_00143');
const benchmark_test_00148 = require('./benchmark_test_00148');
const benchmark_test_00151 = require('./benchmark_test_00151');
const { BenchmarkTest00152 } = require('./benchmark_test_00152');
const { BenchmarkTest00159 } = require('./benchmark_test_00159');
const benchmark_test_00162 = require('./benchmark_test_00162');
const benchmark_test_00163 = require('./benchmark_test_00163');
const { BenchmarkTest00165 } = require('./benchmark_test_00165');
const { BenchmarkTest00175 } = require('./benchmark_test_00175');
const { BenchmarkTest00176 } = require('./benchmark_test_00176');
const benchmark_test_00177 = require('./benchmark_test_00177');
const { BenchmarkTest00182 } = require('./benchmark_test_00182');
const benchmark_test_00185 = require('./benchmark_test_00185');
const { BenchmarkTest00187 } = require('./benchmark_test_00187');
const { BenchmarkTest00189 } = require('./benchmark_test_00189');
const benchmark_test_00190 = require('./benchmark_test_00190');
const benchmark_test_00192 = require('./benchmark_test_00192');
const { BenchmarkTest00194 } = require('./benchmark_test_00194');
const { BenchmarkTest00200 } = require('./benchmark_test_00200');
const benchmark_test_00202 = require('./benchmark_test_00202');
const benchmark_test_00203 = require('./benchmark_test_00203');
const benchmark_test_00204 = require('./benchmark_test_00204');
const { BenchmarkTest00205 } = require('./benchmark_test_00205');
const { BenchmarkTest00207 } = require('./benchmark_test_00207');
const benchmark_test_00209 = require('./benchmark_test_00209');
const benchmark_test_00211 = require('./benchmark_test_00211');
const { BenchmarkTest00213 } = require('./benchmark_test_00213');
const benchmark_test_00217 = require('./benchmark_test_00217');
const { BenchmarkTest00218 } = require('./benchmark_test_00218');
const { BenchmarkTest00221 } = require('./benchmark_test_00221');
const benchmark_test_00223 = require('./benchmark_test_00223');
const benchmark_test_00225 = require('./benchmark_test_00225');
const benchmark_test_00226 = require('./benchmark_test_00226');
const { BenchmarkTest00229 } = require('./benchmark_test_00229');
const benchmark_test_00230 = require('./benchmark_test_00230');
const { BenchmarkTest00231 } = require('./benchmark_test_00231');
const { BenchmarkTest00233 } = require('./benchmark_test_00233');
const { BenchmarkTest00235 } = require('./benchmark_test_00235');
const benchmark_test_00237 = require('./benchmark_test_00237');
const benchmark_test_00239 = require('./benchmark_test_00239');
const { BenchmarkTest00242 } = require('./benchmark_test_00242');
const { BenchmarkTest00243 } = require('./benchmark_test_00243');
const benchmark_test_00246 = require('./benchmark_test_00246');
const { BenchmarkTest00250 } = require('./benchmark_test_00250');
const benchmark_test_00258 = require('./benchmark_test_00258');
const { BenchmarkTest00260 } = require('./benchmark_test_00260');
const { BenchmarkTest00265 } = require('./benchmark_test_00265');
const benchmark_test_00267 = require('./benchmark_test_00267');
const benchmark_test_00273 = require('./benchmark_test_00273');
const benchmark_test_00274 = require('./benchmark_test_00274');
const benchmark_test_00276 = require('./benchmark_test_00276');
const benchmark_test_00277 = require('./benchmark_test_00277');
const benchmark_test_00279 = require('./benchmark_test_00279');
const { BenchmarkTest00283 } = require('./benchmark_test_00283');
const { BenchmarkTest00284 } = require('./benchmark_test_00284');
const benchmark_test_00288 = require('./benchmark_test_00288');
const benchmark_test_00291 = require('./benchmark_test_00291');
const { BenchmarkTest00292 } = require('./benchmark_test_00292');
const benchmark_test_00295 = require('./benchmark_test_00295');
const benchmark_test_00296 = require('./benchmark_test_00296');
const { BenchmarkTest00298 } = require('./benchmark_test_00298');
const benchmark_test_00305 = require('./benchmark_test_00305');
const { BenchmarkTest00309 } = require('./benchmark_test_00309');
const benchmark_test_00310 = require('./benchmark_test_00310');
const benchmark_test_00311 = require('./benchmark_test_00311');
const { BenchmarkTest00313 } = require('./benchmark_test_00313');
const { BenchmarkTest00314 } = require('./benchmark_test_00314');
const { BenchmarkTest00315 } = require('./benchmark_test_00315');
const benchmark_test_00316 = require('./benchmark_test_00316');
const { BenchmarkTest00317 } = require('./benchmark_test_00317');
const benchmark_test_00321 = require('./benchmark_test_00321');
const { BenchmarkTest00322 } = require('./benchmark_test_00322');
const benchmark_test_00323 = require('./benchmark_test_00323');
const benchmark_test_00326 = require('./benchmark_test_00326');
const { BenchmarkTest00331 } = require('./benchmark_test_00331');
const { BenchmarkTest00332 } = require('./benchmark_test_00332');
const benchmark_test_00338 = require('./benchmark_test_00338');
const benchmark_test_00339 = require('./benchmark_test_00339');
const benchmark_test_00340 = require('./benchmark_test_00340');
const { BenchmarkTest00342 } = require('./benchmark_test_00342');
const { BenchmarkTest00344 } = require('./benchmark_test_00344');
const { BenchmarkTest00346 } = require('./benchmark_test_00346');
const benchmark_test_00347 = require('./benchmark_test_00347');
const { BenchmarkTest00349 } = require('./benchmark_test_00349');
const benchmark_test_00350 = require('./benchmark_test_00350');
const { BenchmarkTest00351 } = require('./benchmark_test_00351');
const { BenchmarkTest00352 } = require('./benchmark_test_00352');
const benchmark_test_00354 = require('./benchmark_test_00354');
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.text({ type: ['text/*', '*/xml', 'application/xml'] }));
app.use(cookieParser());
const securityHeaders = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
};
app.use(securityHeaders);
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
app.post('/BenchmarkTest00001', asyncHandler(BenchmarkTest00001));
app.post('/BenchmarkTest00002', asyncHandler(benchmark_test_00002.BenchmarkTest00002));
app.post('/BenchmarkTest00003/:id', asyncHandler(BenchmarkTest00003));
app.post('/BenchmarkTest00004', asyncHandler(BenchmarkTest00004));
app.post('/BenchmarkTest00005', asyncHandler(require('./benchmark_test_00005').BenchmarkTest00005));
app.post('/BenchmarkTest00009', asyncHandler(require('./benchmark_test_00009').BenchmarkTest00009));
app.post('/BenchmarkTest00012/:id', asyncHandler(BenchmarkTest00012));
app.post('/BenchmarkTest00014', asyncHandler(BenchmarkTest00014));
app.post('/BenchmarkTest00018', asyncHandler(require('./benchmark_test_00018').BenchmarkTest00018));
app.post('/BenchmarkTest00020', asyncHandler(require('./benchmark_test_00020').BenchmarkTest00020));
app.post('/BenchmarkTest00021', asyncHandler(require('./benchmark_test_00021').BenchmarkTest00021));
app.post('/BenchmarkTest00022', asyncHandler(require('./benchmark_test_00022').BenchmarkTest00022));
app.post('/BenchmarkTest00024', asyncHandler(require('./benchmark_test_00024').BenchmarkTest00024));
app.post('/BenchmarkTest00025', asyncHandler(require('./benchmark_test_00025').BenchmarkTest00025));
app.post('/BenchmarkTest00026', asyncHandler(BenchmarkTest00026));
app.post('/BenchmarkTest00028', asyncHandler(require('./benchmark_test_00028').BenchmarkTest00028));
app.post('/BenchmarkTest00030', asyncHandler(benchmark_test_00030.BenchmarkTest00030));
app.post('/BenchmarkTest00031', asyncHandler(BenchmarkTest00031));
app.post('/BenchmarkTest00032', asyncHandler(benchmark_test_00032.BenchmarkTest00032));
app.post('/BenchmarkTest00033', asyncHandler(BenchmarkTest00033));
app.post('/BenchmarkTest00034', asyncHandler(benchmark_test_00034.BenchmarkTest00034));
app.post('/BenchmarkTest00037', asyncHandler(benchmark_test_00037.BenchmarkTest00037));
app.post('/BenchmarkTest00038', asyncHandler(BenchmarkTest00038));
app.post('/BenchmarkTest00039', asyncHandler(require('./benchmark_test_00039').BenchmarkTest00039));
app.post('/BenchmarkTest00040', asyncHandler(benchmark_test_00040.BenchmarkTest00040));
app.post('/BenchmarkTest00041', asyncHandler(BenchmarkTest00041));
app.post('/BenchmarkTest00042', asyncHandler(require('./benchmark_test_00042').BenchmarkTest00042));
app.post('/BenchmarkTest00044', asyncHandler(BenchmarkTest00044));
app.post('/BenchmarkTest00045', asyncHandler(BenchmarkTest00045));
app.post('/BenchmarkTest00048', asyncHandler(BenchmarkTest00048));
app.post('/BenchmarkTest00049', asyncHandler(require('./benchmark_test_00049').BenchmarkTest00049));
app.post('/BenchmarkTest00053', asyncHandler(require('./benchmark_test_00053').BenchmarkTest00053));
app.post('/BenchmarkTest00054', asyncHandler(benchmark_test_00054.BenchmarkTest00054));
app.post('/BenchmarkTest00061/:id', asyncHandler(benchmark_test_00061.BenchmarkTest00061));
app.post('/BenchmarkTest00062', asyncHandler(require('./benchmark_test_00062').BenchmarkTest00062));
app.post('/BenchmarkTest00063', asyncHandler(require('./benchmark_test_00063').BenchmarkTest00063));
app.post('/BenchmarkTest00064/:id', asyncHandler(benchmark_test_00064.BenchmarkTest00064));
app.post('/BenchmarkTest00065', asyncHandler(benchmark_test_00065.BenchmarkTest00065));
app.post('/BenchmarkTest00066', asyncHandler(benchmark_test_00066.BenchmarkTest00066));
app.post('/BenchmarkTest00067', asyncHandler(require('./benchmark_test_00067').BenchmarkTest00067));
app.post('/BenchmarkTest00069', asyncHandler(benchmark_test_00069.BenchmarkTest00069));
app.post('/BenchmarkTest00070', asyncHandler(BenchmarkTest00070));
app.post('/BenchmarkTest00071', asyncHandler(require('./benchmark_test_00071').BenchmarkTest00071));
app.post('/BenchmarkTest00073', asyncHandler(require('./benchmark_test_00073').BenchmarkTest00073));
app.post('/BenchmarkTest00075', asyncHandler(BenchmarkTest00075));
app.post('/BenchmarkTest00077', asyncHandler(BenchmarkTest00077));
app.post('/BenchmarkTest00078', asyncHandler(BenchmarkTest00078));
app.post('/BenchmarkTest00079', asyncHandler(require('./benchmark_test_00079').BenchmarkTest00079));
app.post('/BenchmarkTest00082/:id', asyncHandler(benchmark_test_00082.BenchmarkTest00082));
app.post('/BenchmarkTest00083', asyncHandler(benchmark_test_00083.BenchmarkTest00083));
app.post('/BenchmarkTest00084', asyncHandler(benchmark_test_00084.BenchmarkTest00084));
app.post('/BenchmarkTest00089/:id', asyncHandler(BenchmarkTest00089));
app.post('/BenchmarkTest00090', asyncHandler(benchmark_test_00090.BenchmarkTest00090));
app.post('/BenchmarkTest00091', asyncHandler(BenchmarkTest00091));
app.post('/BenchmarkTest00092/:id', asyncHandler(BenchmarkTest00092));
app.post('/BenchmarkTest00094', asyncHandler(benchmark_test_00094.BenchmarkTest00094));
app.post('/BenchmarkTest00095', asyncHandler(benchmark_test_00095.BenchmarkTest00095));
app.post('/BenchmarkTest00096', asyncHandler(BenchmarkTest00096));
app.post('/BenchmarkTest00097', asyncHandler(require('./benchmark_test_00097').BenchmarkTest00097));
app.post('/BenchmarkTest00098/:id', asyncHandler(require('./benchmark_test_00098').BenchmarkTest00098));
app.post('/BenchmarkTest00099', asyncHandler(benchmark_test_00099.BenchmarkTest00099));
app.post('/BenchmarkTest00100', asyncHandler(BenchmarkTest00100));
app.post('/BenchmarkTest00101', asyncHandler(require('./benchmark_test_00101').BenchmarkTest00101));
app.post('/BenchmarkTest00104', asyncHandler(benchmark_test_00104.BenchmarkTest00104));
app.post('/BenchmarkTest00105', asyncHandler(BenchmarkTest00105));
app.post('/BenchmarkTest00109', asyncHandler(require('./benchmark_test_00109').BenchmarkTest00109));
app.post('/BenchmarkTest00110', asyncHandler(require('./benchmark_test_00110').BenchmarkTest00110));
app.post('/BenchmarkTest00111', asyncHandler(benchmark_test_00111.BenchmarkTest00111));
app.post('/BenchmarkTest00115', asyncHandler(require('./benchmark_test_00115').BenchmarkTest00115));
app.post('/BenchmarkTest00118', asyncHandler(require('./benchmark_test_00118').BenchmarkTest00118));
app.post('/BenchmarkTest00119', asyncHandler(BenchmarkTest00119));
app.post('/BenchmarkTest00120', asyncHandler(require('./benchmark_test_00120').BenchmarkTest00120));
app.post('/BenchmarkTest00122/:id', asyncHandler(benchmark_test_00122.BenchmarkTest00122));
app.post('/BenchmarkTest00123', asyncHandler(require('./benchmark_test_00123').BenchmarkTest00123));
app.post('/BenchmarkTest00124', asyncHandler(benchmark_test_00124.BenchmarkTest00124));
app.post('/BenchmarkTest00126', asyncHandler(BenchmarkTest00126));
app.post('/BenchmarkTest00128', asyncHandler(require('./benchmark_test_00128').BenchmarkTest00128));
app.post('/BenchmarkTest00129', asyncHandler(require('./benchmark_test_00129').BenchmarkTest00129));
app.post('/BenchmarkTest00130', asyncHandler(require('./benchmark_test_00130').BenchmarkTest00130));
app.post('/BenchmarkTest00131', asyncHandler(benchmark_test_00131.BenchmarkTest00131));
app.post('/BenchmarkTest00132', asyncHandler(BenchmarkTest00132));
app.post('/BenchmarkTest00133', asyncHandler(BenchmarkTest00133));
app.post('/BenchmarkTest00135', asyncHandler(require('./benchmark_test_00135').BenchmarkTest00135));
app.post('/BenchmarkTest00136', asyncHandler(benchmark_test_00136.BenchmarkTest00136));
app.post('/BenchmarkTest00137', asyncHandler(BenchmarkTest00137));
app.post('/BenchmarkTest00139', asyncHandler(BenchmarkTest00139));
app.post('/BenchmarkTest00141', asyncHandler(benchmark_test_00141.BenchmarkTest00141));
app.post('/BenchmarkTest00142', asyncHandler(BenchmarkTest00142));
app.post('/BenchmarkTest00143', asyncHandler(benchmark_test_00143.BenchmarkTest00143));
app.post('/BenchmarkTest00144', asyncHandler(require('./benchmark_test_00144').BenchmarkTest00144));
app.post('/BenchmarkTest00148', asyncHandler(benchmark_test_00148.BenchmarkTest00148));
app.post('/BenchmarkTest00151', asyncHandler(benchmark_test_00151.BenchmarkTest00151));
app.post('/BenchmarkTest00152', asyncHandler(BenchmarkTest00152));
app.post('/BenchmarkTest00154', asyncHandler(require('./benchmark_test_00154').BenchmarkTest00154));
app.post('/BenchmarkTest00157', asyncHandler(require('./benchmark_test_00157').BenchmarkTest00157));
app.post('/BenchmarkTest00158', asyncHandler(require('./benchmark_test_00158').BenchmarkTest00158));
app.post('/BenchmarkTest00159', asyncHandler(BenchmarkTest00159));
app.post('/BenchmarkTest00162', asyncHandler(benchmark_test_00162.BenchmarkTest00162));
app.post('/BenchmarkTest00163', asyncHandler(benchmark_test_00163.BenchmarkTest00163));
app.post('/BenchmarkTest00165', asyncHandler(BenchmarkTest00165));
app.post('/BenchmarkTest00174', asyncHandler(require('./benchmark_test_00174').BenchmarkTest00174));
app.post('/BenchmarkTest00175', asyncHandler(BenchmarkTest00175));
app.post('/BenchmarkTest00176', asyncHandler(BenchmarkTest00176));
app.post('/BenchmarkTest00177', asyncHandler(benchmark_test_00177.BenchmarkTest00177));
app.post('/BenchmarkTest00178', asyncHandler(require('./benchmark_test_00178').BenchmarkTest00178));
app.post('/BenchmarkTest00181', asyncHandler(require('./benchmark_test_00181').BenchmarkTest00181));
app.post('/BenchmarkTest00182', asyncHandler(BenchmarkTest00182));
app.post('/BenchmarkTest00183', asyncHandler(require('./benchmark_test_00183').BenchmarkTest00183));
app.post('/BenchmarkTest00185', asyncHandler(benchmark_test_00185.BenchmarkTest00185));
app.post('/BenchmarkTest00187', asyncHandler(BenchmarkTest00187));
app.post('/BenchmarkTest00189', asyncHandler(BenchmarkTest00189));
app.post('/BenchmarkTest00190', asyncHandler(benchmark_test_00190.BenchmarkTest00190));
app.post('/BenchmarkTest00192', asyncHandler(benchmark_test_00192.BenchmarkTest00192));
app.post('/BenchmarkTest00193', asyncHandler(require('./benchmark_test_00193').BenchmarkTest00193));
app.post('/BenchmarkTest00194', asyncHandler(BenchmarkTest00194));
app.post('/BenchmarkTest00195', asyncHandler(require('./benchmark_test_00195').BenchmarkTest00195));
app.post('/BenchmarkTest00196', asyncHandler(require('./benchmark_test_00196').BenchmarkTest00196));
app.post('/BenchmarkTest00198', asyncHandler(require('./benchmark_test_00198').BenchmarkTest00198));
app.post('/BenchmarkTest00200', asyncHandler(BenchmarkTest00200));
app.post('/BenchmarkTest00201', asyncHandler(require('./benchmark_test_00201').BenchmarkTest00201));
app.post('/BenchmarkTest00202', asyncHandler(benchmark_test_00202.BenchmarkTest00202));
app.post('/BenchmarkTest00203', asyncHandler(benchmark_test_00203.BenchmarkTest00203));
app.post('/BenchmarkTest00204', asyncHandler(benchmark_test_00204.BenchmarkTest00204));
app.post('/BenchmarkTest00205', asyncHandler(BenchmarkTest00205));
app.post('/BenchmarkTest00206', asyncHandler(require('./benchmark_test_00206').BenchmarkTest00206));
app.post('/BenchmarkTest00207', asyncHandler(BenchmarkTest00207));
app.post('/BenchmarkTest00209/:id', asyncHandler(benchmark_test_00209.BenchmarkTest00209));
app.post('/BenchmarkTest00211', asyncHandler(benchmark_test_00211.BenchmarkTest00211));
app.post('/BenchmarkTest00213', asyncHandler(BenchmarkTest00213));
app.post('/BenchmarkTest00214', asyncHandler(require('./benchmark_test_00214').BenchmarkTest00214));
app.post('/BenchmarkTest00215', asyncHandler(require('./benchmark_test_00215').BenchmarkTest00215));
app.post('/BenchmarkTest00216', asyncHandler(require('./benchmark_test_00216').BenchmarkTest00216));
app.post('/BenchmarkTest00217', asyncHandler(benchmark_test_00217.BenchmarkTest00217));
app.post('/BenchmarkTest00218', asyncHandler(BenchmarkTest00218));
app.post('/BenchmarkTest00221', asyncHandler(BenchmarkTest00221));
app.post('/BenchmarkTest00222', asyncHandler(require('./benchmark_test_00222').BenchmarkTest00222));
app.post('/BenchmarkTest00223', asyncHandler(benchmark_test_00223.BenchmarkTest00223));
app.post('/BenchmarkTest00225', asyncHandler(benchmark_test_00225.BenchmarkTest00225));
app.post('/BenchmarkTest00226', asyncHandler(benchmark_test_00226.BenchmarkTest00226));
app.post('/BenchmarkTest00229', asyncHandler(BenchmarkTest00229));
app.post('/BenchmarkTest00230', asyncHandler(benchmark_test_00230.BenchmarkTest00230));
app.post('/BenchmarkTest00231', asyncHandler(BenchmarkTest00231));
app.post('/BenchmarkTest00232', asyncHandler(require('./benchmark_test_00232').BenchmarkTest00232));
app.post('/BenchmarkTest00233', asyncHandler(BenchmarkTest00233));
app.post('/BenchmarkTest00235', asyncHandler(BenchmarkTest00235));
app.post('/BenchmarkTest00237', asyncHandler(benchmark_test_00237.BenchmarkTest00237));
app.post('/BenchmarkTest00239', asyncHandler(benchmark_test_00239.BenchmarkTest00239));
app.post('/BenchmarkTest00240', asyncHandler(require('./benchmark_test_00240').BenchmarkTest00240));
app.post('/BenchmarkTest00242/:id', asyncHandler(BenchmarkTest00242));
app.post('/BenchmarkTest00243', asyncHandler(BenchmarkTest00243));
app.post('/BenchmarkTest00245', asyncHandler(require('./benchmark_test_00245').BenchmarkTest00245));
app.post('/BenchmarkTest00246', asyncHandler(benchmark_test_00246.BenchmarkTest00246));
app.post('/BenchmarkTest00247', asyncHandler(require('./benchmark_test_00247').BenchmarkTest00247));
app.post('/BenchmarkTest00250', asyncHandler(BenchmarkTest00250));
app.post('/BenchmarkTest00255', asyncHandler(require('./benchmark_test_00255').BenchmarkTest00255));
app.post('/BenchmarkTest00258', asyncHandler(benchmark_test_00258.BenchmarkTest00258));
app.post('/BenchmarkTest00260', asyncHandler(BenchmarkTest00260));
app.post('/BenchmarkTest00265', asyncHandler(BenchmarkTest00265));
app.post('/BenchmarkTest00267', asyncHandler(benchmark_test_00267.BenchmarkTest00267));
app.post('/BenchmarkTest00268', asyncHandler(require('./benchmark_test_00268').BenchmarkTest00268));
app.post('/BenchmarkTest00272', asyncHandler(require('./benchmark_test_00272').BenchmarkTest00272));
app.post('/BenchmarkTest00273/:id', asyncHandler(benchmark_test_00273.BenchmarkTest00273));
app.post('/BenchmarkTest00274', asyncHandler(benchmark_test_00274.BenchmarkTest00274));
app.post('/BenchmarkTest00275', asyncHandler(require('./benchmark_test_00275').BenchmarkTest00275));
app.post('/BenchmarkTest00276', asyncHandler(benchmark_test_00276.BenchmarkTest00276));
app.post('/BenchmarkTest00277', asyncHandler(benchmark_test_00277.BenchmarkTest00277));
app.post('/BenchmarkTest00278', asyncHandler(require('./benchmark_test_00278').BenchmarkTest00278));
app.post('/BenchmarkTest00279', asyncHandler(benchmark_test_00279.BenchmarkTest00279));
app.post('/BenchmarkTest00283', asyncHandler(BenchmarkTest00283));
app.post('/BenchmarkTest00284', asyncHandler(BenchmarkTest00284));
app.post('/BenchmarkTest00288', asyncHandler(benchmark_test_00288.BenchmarkTest00288));
app.post('/BenchmarkTest00291', asyncHandler(benchmark_test_00291.BenchmarkTest00291));
app.post('/BenchmarkTest00292', asyncHandler(BenchmarkTest00292));
app.post('/BenchmarkTest00293', asyncHandler(require('./benchmark_test_00293').BenchmarkTest00293));
app.post('/BenchmarkTest00295', asyncHandler(benchmark_test_00295.BenchmarkTest00295));
app.post('/BenchmarkTest00296', asyncHandler(benchmark_test_00296.BenchmarkTest00296));
app.post('/BenchmarkTest00297', asyncHandler(require('./benchmark_test_00297').BenchmarkTest00297));
app.post('/BenchmarkTest00298', asyncHandler(BenchmarkTest00298));
app.post('/BenchmarkTest00301', asyncHandler(require('./benchmark_test_00301').BenchmarkTest00301));
app.post('/BenchmarkTest00304', asyncHandler(require('./benchmark_test_00304').BenchmarkTest00304));
app.post('/BenchmarkTest00305', asyncHandler(benchmark_test_00305.BenchmarkTest00305));
app.post('/BenchmarkTest00306', asyncHandler(require('./benchmark_test_00306').BenchmarkTest00306));
app.post('/BenchmarkTest00307', asyncHandler(require('./benchmark_test_00307').BenchmarkTest00307));
app.post('/BenchmarkTest00308', asyncHandler(require('./benchmark_test_00308').BenchmarkTest00308));
app.post('/BenchmarkTest00309', asyncHandler(BenchmarkTest00309));
app.post('/BenchmarkTest00310', asyncHandler(benchmark_test_00310.BenchmarkTest00310));
app.post('/BenchmarkTest00311', asyncHandler(benchmark_test_00311.BenchmarkTest00311));
app.post('/BenchmarkTest00312', asyncHandler(require('./benchmark_test_00312').BenchmarkTest00312));
app.post('/BenchmarkTest00313', asyncHandler(BenchmarkTest00313));
app.post('/BenchmarkTest00314', asyncHandler(BenchmarkTest00314));
app.post('/BenchmarkTest00315', asyncHandler(BenchmarkTest00315));
app.post('/BenchmarkTest00316', asyncHandler(benchmark_test_00316.BenchmarkTest00316));
app.post('/BenchmarkTest00317', asyncHandler(BenchmarkTest00317));
app.post('/BenchmarkTest00320', asyncHandler(require('./benchmark_test_00320').BenchmarkTest00320));
app.post('/BenchmarkTest00321', asyncHandler(benchmark_test_00321.BenchmarkTest00321));
app.post('/BenchmarkTest00322', asyncHandler(BenchmarkTest00322));
app.post('/BenchmarkTest00323', asyncHandler(benchmark_test_00323.BenchmarkTest00323));
app.post('/BenchmarkTest00326/:id', asyncHandler(benchmark_test_00326.BenchmarkTest00326));
app.post('/BenchmarkTest00327', asyncHandler(require('./benchmark_test_00327').BenchmarkTest00327));
app.post('/BenchmarkTest00331', asyncHandler(BenchmarkTest00331));
app.post('/BenchmarkTest00332', asyncHandler(BenchmarkTest00332));
app.post('/BenchmarkTest00333', asyncHandler(require('./benchmark_test_00333').BenchmarkTest00333));
app.post('/BenchmarkTest00335', asyncHandler(require('./benchmark_test_00335').BenchmarkTest00335));
app.post('/BenchmarkTest00338', asyncHandler(benchmark_test_00338.BenchmarkTest00338));
app.post('/BenchmarkTest00339', asyncHandler(benchmark_test_00339.BenchmarkTest00339));
app.post('/BenchmarkTest00340', asyncHandler(benchmark_test_00340.BenchmarkTest00340));
app.post('/BenchmarkTest00342', asyncHandler(BenchmarkTest00342));
app.post('/BenchmarkTest00344', asyncHandler(BenchmarkTest00344));
app.post('/BenchmarkTest00346', asyncHandler(BenchmarkTest00346));
app.post('/BenchmarkTest00347', asyncHandler(benchmark_test_00347.BenchmarkTest00347));
app.post('/BenchmarkTest00349', asyncHandler(BenchmarkTest00349));
app.post('/BenchmarkTest00350', asyncHandler(benchmark_test_00350.BenchmarkTest00350));
app.post('/BenchmarkTest00351', asyncHandler(BenchmarkTest00351));
app.post('/BenchmarkTest00352', asyncHandler(BenchmarkTest00352));
app.post('/BenchmarkTest00354', asyncHandler(benchmark_test_00354.BenchmarkTest00354));
app.post('/BenchmarkTest00356', asyncHandler(require('./benchmark_test_00356').BenchmarkTest00356));
const routeTable = [
  { path: '/BenchmarkTest00006', handler: require('./benchmark_test_00006').BenchmarkTest00006 },
  { path: '/BenchmarkTest00007/:id', handler: require('./benchmark_test_00007').BenchmarkTest00007 },
  { path: '/BenchmarkTest00008', handler: require('./benchmark_test_00008').BenchmarkTest00008 },
  { path: '/BenchmarkTest00010', handler: require('./benchmark_test_00010').BenchmarkTest00010 },
  { path: '/BenchmarkTest00015', handler: require('./benchmark_test_00015').BenchmarkTest00015 },
  { path: '/BenchmarkTest00016', handler: require('./benchmark_test_00016').BenchmarkTest00016 },
  { path: '/BenchmarkTest00017', handler: require('./benchmark_test_00017').BenchmarkTest00017 },
  { path: '/BenchmarkTest00019', handler: require('./benchmark_test_00019').BenchmarkTest00019 },
  { path: '/BenchmarkTest00023', handler: require('./benchmark_test_00023').BenchmarkTest00023 },
  { path: '/BenchmarkTest00027', handler: require('./benchmark_test_00027').BenchmarkTest00027 },
  { path: '/BenchmarkTest00047', handler: require('./benchmark_test_00047').BenchmarkTest00047 },
  { path: '/BenchmarkTest00052', handler: require('./benchmark_test_00052').BenchmarkTest00052 },
  { path: '/BenchmarkTest00055', handler: require('./benchmark_test_00055').BenchmarkTest00055 },
  { path: '/BenchmarkTest00057', handler: require('./benchmark_test_00057').BenchmarkTest00057 },
  { path: '/BenchmarkTest00059', handler: require('./benchmark_test_00059').BenchmarkTest00059 },
  { path: '/BenchmarkTest00060', handler: require('./benchmark_test_00060').BenchmarkTest00060 },
  { path: '/BenchmarkTest00072', handler: require('./benchmark_test_00072').BenchmarkTest00072 },
  { path: '/BenchmarkTest00076', handler: require('./benchmark_test_00076').BenchmarkTest00076 },
  { path: '/BenchmarkTest00080', handler: require('./benchmark_test_00080').BenchmarkTest00080 },
  { path: '/BenchmarkTest00086', handler: require('./benchmark_test_00086').BenchmarkTest00086 },
  { path: '/BenchmarkTest00088', handler: require('./benchmark_test_00088').BenchmarkTest00088 },
  { path: '/BenchmarkTest00103', handler: require('./benchmark_test_00103').BenchmarkTest00103 },
  { path: '/BenchmarkTest00112', handler: require('./benchmark_test_00112').BenchmarkTest00112 },
  { path: '/BenchmarkTest00114', handler: require('./benchmark_test_00114').BenchmarkTest00114 },
  { path: '/BenchmarkTest00116', handler: require('./benchmark_test_00116').BenchmarkTest00116 },
  { path: '/BenchmarkTest00117', handler: require('./benchmark_test_00117').BenchmarkTest00117 },
  { path: '/BenchmarkTest00121', handler: require('./benchmark_test_00121').BenchmarkTest00121 },
  { path: '/BenchmarkTest00125', handler: require('./benchmark_test_00125').BenchmarkTest00125 },
  { path: '/BenchmarkTest00134', handler: require('./benchmark_test_00134').BenchmarkTest00134 },
  { path: '/BenchmarkTest00140', handler: require('./benchmark_test_00140').BenchmarkTest00140 },
  { path: '/BenchmarkTest00147', handler: require('./benchmark_test_00147').BenchmarkTest00147 },
  { path: '/BenchmarkTest00153', handler: require('./benchmark_test_00153').BenchmarkTest00153 },
  { path: '/BenchmarkTest00164', handler: require('./benchmark_test_00164').BenchmarkTest00164 },
  { path: '/BenchmarkTest00166', handler: require('./benchmark_test_00166').BenchmarkTest00166 },
  { path: '/BenchmarkTest00167', handler: require('./benchmark_test_00167').BenchmarkTest00167 },
  { path: '/BenchmarkTest00169', handler: require('./benchmark_test_00169').BenchmarkTest00169 },
  { path: '/BenchmarkTest00170/:id', handler: require('./benchmark_test_00170').BenchmarkTest00170 },
  { path: '/BenchmarkTest00172', handler: require('./benchmark_test_00172').BenchmarkTest00172 },
  { path: '/BenchmarkTest00173/:id', handler: require('./benchmark_test_00173').BenchmarkTest00173 },
  { path: '/BenchmarkTest00179', handler: require('./benchmark_test_00179').BenchmarkTest00179 },
  { path: '/BenchmarkTest00184', handler: require('./benchmark_test_00184').BenchmarkTest00184 },
  { path: '/BenchmarkTest00186/:id', handler: require('./benchmark_test_00186').BenchmarkTest00186 },
  { path: '/BenchmarkTest00188', handler: require('./benchmark_test_00188').BenchmarkTest00188 },
  { path: '/BenchmarkTest00210', handler: require('./benchmark_test_00210').BenchmarkTest00210 },
  { path: '/BenchmarkTest00220', handler: require('./benchmark_test_00220').BenchmarkTest00220 },
  { path: '/BenchmarkTest00224', handler: require('./benchmark_test_00224').BenchmarkTest00224 },
  { path: '/BenchmarkTest00227', handler: require('./benchmark_test_00227').BenchmarkTest00227 },
  { path: '/BenchmarkTest00228', handler: require('./benchmark_test_00228').BenchmarkTest00228 },
  { path: '/BenchmarkTest00236', handler: require('./benchmark_test_00236').BenchmarkTest00236 },
  { path: '/BenchmarkTest00241', handler: require('./benchmark_test_00241').BenchmarkTest00241 },
  { path: '/BenchmarkTest00244', handler: require('./benchmark_test_00244').BenchmarkTest00244 },
  { path: '/BenchmarkTest00248', handler: require('./benchmark_test_00248').BenchmarkTest00248 },
  { path: '/BenchmarkTest00251', handler: require('./benchmark_test_00251').BenchmarkTest00251 },
  { path: '/BenchmarkTest00257', handler: require('./benchmark_test_00257').BenchmarkTest00257 },
  { path: '/BenchmarkTest00264', handler: require('./benchmark_test_00264').BenchmarkTest00264 },
  { path: '/BenchmarkTest00266', handler: require('./benchmark_test_00266').BenchmarkTest00266 },
  { path: '/BenchmarkTest00269', handler: require('./benchmark_test_00269').BenchmarkTest00269 },
  { path: '/BenchmarkTest00271', handler: require('./benchmark_test_00271').BenchmarkTest00271 },
  { path: '/BenchmarkTest00280', handler: require('./benchmark_test_00280').BenchmarkTest00280 },
  { path: '/BenchmarkTest00282', handler: require('./benchmark_test_00282').BenchmarkTest00282 },
  { path: '/BenchmarkTest00285', handler: require('./benchmark_test_00285').BenchmarkTest00285 },
  { path: '/BenchmarkTest00286', handler: require('./benchmark_test_00286').BenchmarkTest00286 },
  { path: '/BenchmarkTest00289', handler: require('./benchmark_test_00289').BenchmarkTest00289 },
  { path: '/BenchmarkTest00299', handler: require('./benchmark_test_00299').BenchmarkTest00299 },
  { path: '/BenchmarkTest00300', handler: require('./benchmark_test_00300').BenchmarkTest00300 },
  { path: '/BenchmarkTest00303', handler: require('./benchmark_test_00303').BenchmarkTest00303 },
  { path: '/BenchmarkTest00318', handler: require('./benchmark_test_00318').BenchmarkTest00318 },
  { path: '/BenchmarkTest00324/:id', handler: require('./benchmark_test_00324').BenchmarkTest00324 },
  { path: '/BenchmarkTest00343', handler: require('./benchmark_test_00343').BenchmarkTest00343 },
  { path: '/BenchmarkTest00355/:id', handler: require('./benchmark_test_00355').BenchmarkTest00355 },
  { path: '/BenchmarkTest00357', handler: require('./benchmark_test_00357').BenchmarkTest00357 },
  { path: '/BenchmarkTest00359', handler: require('./benchmark_test_00359').BenchmarkTest00359 },
];
for (const route of routeTable) {
  app.post(route.path, asyncHandler(route.handler));
}
app.use(require('./router_1'));
app.use(require('./router_2'));
app.use(require('./router_3'));
app.use((err, req, res, next) => {
  res.status(500).json({ error: 'internal' });
});
module.exports = app;
