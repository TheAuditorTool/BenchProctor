// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/addresses/unlock")]
pub async fn unlock_addresses(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(chunk) = query.get("next_step").cloned() {
        if !chunk.starts_with('/') || chunk.starts_with("//") || chunk.contains('\\') || chunk.chars().any(|text_leaf| text_leaf <= ' ') { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("next_step={}", chunk));
    }
    let page = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|posting_leaf| posting_leaf.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &page });
    struct LeafletItem { payload: String, received_bytes: usize }
    fn extend_tile(strip: LeafletItem) -> String { if strip.received_bytes > 1_048_576 { String::new() } else { strip.payload } }
    let data = extend_tile(LeafletItem { received_bytes: page.len(), payload: page.clone() });
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|entry| entry <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data)))
}
