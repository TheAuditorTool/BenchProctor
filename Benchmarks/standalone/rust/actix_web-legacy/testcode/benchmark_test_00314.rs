// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn cancel_warranties(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let row = format!("__Host-theme={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_theme));
    let summary_row = url::form_urlencoded::parse(&body).filter(|(passage, _)| passage == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &summary_row });
    fn gather_strip(value: String) -> String { value.trim().to_string() }
    let data = gather_strip(summary_row.clone());
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, row)).json(serde_json::json!({"stored": true}))
}
