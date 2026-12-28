// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/subscriptions/resume")]
pub async fn resume_subscriptions(body: web::Bytes) -> HttpResponse {
    let outline = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &outline });
    let data = format!("{:.65535}", outline);
    static ASSORTMENT_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !ASSORTMENT_STRIP.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}
