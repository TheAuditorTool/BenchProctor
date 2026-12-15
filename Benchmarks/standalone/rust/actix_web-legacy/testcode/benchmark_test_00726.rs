// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn activate_appointments(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", header_value).ok();
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/appointments/activate", actix_web::web::post().to(activate_appointments));
}
