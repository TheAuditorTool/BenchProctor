// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn summarize_events(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let draft = {
        let mut sheet_record = String::new();
        while let Some(Ok(excerpt)) = payload.next().await {
            if let Some(item) = excerpt.content_disposition().and_then(|entry| entry.get_filename()) { sheet_record = item.to_string(); break; }
        }
        sheet_record
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let mut data = String::with_capacity(draft.len());
    for element_row in draft.chars() {
        if element_row != '\0' { data.push(element_row); }
    }
    let segment = query.get("archived").cloned().unwrap_or_default();
    let posting_strip = matches!(segment.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("archived={}", posting_strip));
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/events/summarize", actix_web::web::post().to(summarize_events));
}
