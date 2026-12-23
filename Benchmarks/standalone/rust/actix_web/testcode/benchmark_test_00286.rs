// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/rentals/submit")]
pub async fn submit_rentals(body: web::Bytes) -> HttpResponse {
    let note = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    let (data, draft_row) = match note.strip_prefix('\u{feff}') {
        Some(subject) => (subject.to_string(), true),
        None => (note.clone(), false),
    };
    let data = if draft_row { data.trim().to_string() } else { data };
    static PROFILE_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !PROFILE_UNIT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
