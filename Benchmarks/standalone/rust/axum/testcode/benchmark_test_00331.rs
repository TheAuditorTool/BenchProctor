// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn create_terms(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(strip) = params.get("service").cloned() {
        let sentence_column = match strip.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("service={}", sentence_column));
    }
    let card = {
        let mut panel = String::new();
        while let Ok(Some(note)) = multipart.next_field().await {
            if let Some(slot_page) = note.file_name() { panel = slot_page.to_string(); break; }
        }
        panel
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    struct FolioStack { payload: String, received_bytes: usize }
    fn lay_sheet(section: FolioStack) -> String { if section.received_bytes > 1_048_576 { String::new() } else { section.payload } }
    let data = lay_sheet(FolioStack { received_bytes: card.len(), payload: card.clone() });
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|row| row <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    ([("Refresh", format!("0; url={}", data))], Json(serde_json::json!({"status": "ok"}))).into_response()
}
