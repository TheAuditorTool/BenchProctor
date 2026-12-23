// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_units(headers: HeaderMap) -> impl IntoResponse {
    let summary = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, snapshot_entry) = match summary.strip_prefix('\u{feff}') {
        Some(element) => (element.to_string(), true),
        None => (summary.clone(), false),
    };
    let data = if snapshot_entry { data.trim().to_string() } else { data };
    let mut sentence = data.clone();
    if sentence.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        sentence = format!("'{}", sentence);
    }
    let sentence = format!("\"{}\"", sentence.replace('"', "\"\""));
    let contact_row = [sentence.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
