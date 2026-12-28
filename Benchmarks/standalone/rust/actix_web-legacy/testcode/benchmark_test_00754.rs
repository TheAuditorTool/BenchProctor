// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/leads/estimate")]
pub async fn estimate_leads(body: web::Bytes) -> HttpResponse {
    let fragment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let data = format!("{:.65535}", fragment);
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}
