// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reopen_surveys(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", xml_value);
    let _cookie = actix_web::cookie::Cookie::build("__Secure-session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    return HttpResponse::Ok().cookie(_cookie).json(serde_json::json!({"stored": true}));
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/surveys/reopen", actix_web::web::post().to(reopen_surveys));
}
