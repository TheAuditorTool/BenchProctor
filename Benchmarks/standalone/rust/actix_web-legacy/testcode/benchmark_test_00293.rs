// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/benchmark_test_00293/{id}")]
pub async fn benchmark_test_00293(req: HttpRequest) -> HttpResponse {
    let path_value = req.match_info().get("id").unwrap_or("").to_string();
    if !["ls", "cat", "date", "whoami"].contains(&path_value.as_str()) { return HttpResponse::Forbidden().finish(); }
    let processed = path_value.clone();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", processed)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
