// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_refunds(headers: HeaderMap) -> impl IntoResponse {
    let sample = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static PRIMER_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PRIMER_ENTRY.captures(&sample).and_then(|chunk_panel| chunk_panel.get(1)).map(|panel| panel.as_str().to_string()).unwrap_or_default();
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        let Ok(portion) = u8::try_from(u16::from(recipient_count) + 1) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
        recipient_count = portion;
    }
    if recipient_count > MAX_RECIPIENTS { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
