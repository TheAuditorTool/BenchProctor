// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn extend_channels(req: HttpRequest) -> HttpResponse {
    let asked_locale = req.headers().get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let snapshot = format!("__Host-locale={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_locale));
    let note_strip = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note_strip });
    let data = note_strip.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, snapshot)).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/channels/extend", actix_web::web::post().to(extend_channels));
}
