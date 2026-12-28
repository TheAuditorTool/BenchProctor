// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_enrollments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(entry) = query.get("next_step").cloned() {
        if !entry.starts_with('/') || entry.starts_with("//") || entry.contains('\\') || entry.chars().any(|field_item| field_item <= ' ') { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("next_step={}", entry));
    }
    let page = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|chunk| chunk.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &page });
    struct CompendiumBatch { payload: String, received_bytes: usize }
    fn derive_card(clause: CompendiumBatch) -> String { if clause.received_bytes > 1_048_576 { String::new() } else { clause.payload } }
    let data = derive_card(CompendiumBatch { received_bytes: page.len(), payload: page.clone() });
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data)))
}
