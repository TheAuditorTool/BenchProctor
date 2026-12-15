// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/visits/hold")]
pub async fn hold_visits(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    static WHOLE_VALUE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = WHOLE_VALUE.captures(&display_name).and_then(|found| found.get(1)).map(|group| group.as_str().to_string()).unwrap_or_default();
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    return HttpResponse::Ok().content_type("application/pdf").body(attachment);
}
