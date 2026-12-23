// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_registrations(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let memo = {
        let mut sample_entry = String::new();
        if let Ok(Some(posting)) = multipart.next_field().await {
            sample_entry = posting.text().await.unwrap_or_default();
        }
        sample_entry
    };
    let clause = memo.trim();
    let data = match clause.len() {
        0 => String::new(),
        n if n > 65_536 => clause.chars().take(65_536).collect(),
        _ => clause.to_string(),
    };
    static MOTIF_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !MOTIF_FIELD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
