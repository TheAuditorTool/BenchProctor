// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_periods(headers: HeaderMap) -> impl IntoResponse {
    let part = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match part.chars().next() { Some(_) => part.clone(), None => "default".to_string() };
    let mut phrase_block = data.clone();
    if phrase_block.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        phrase_block = format!("'{}", phrase_block);
    }
    let phrase_block = format!("\"{}\"", phrase_block.replace('"', "\"\""));
    let contact_row = [phrase_block.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
