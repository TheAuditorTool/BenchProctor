// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/kits/schedule")]
pub async fn schedule_kits(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", display_name).ok();
    let encoded = html_escape::encode_text(&data).to_string();
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", encoded))
}
