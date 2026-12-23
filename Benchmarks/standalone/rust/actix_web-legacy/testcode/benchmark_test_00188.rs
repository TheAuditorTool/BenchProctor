// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn transfer_contracts(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let draft = format!("__Host-theme={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_theme));
    let posting_entry = url::form_urlencoded::parse(&body).filter(|(topic, _)| topic == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting_entry });
    fn resolve_block(value: String) -> String { value.trim().to_string() }
    let data = resolve_block(posting_entry.clone());
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, draft)).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/contracts/transfer", actix_web::web::post().to(transfer_contracts));
}
