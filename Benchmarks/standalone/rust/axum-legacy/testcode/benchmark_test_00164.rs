// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn estimate_grants(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(text) = params.get("group").cloned() {
        static PRESET_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PRESET_UNIT.is_match(&text) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("group set to {}", text);
    }
    let item_line = String::from_utf8_lossy(&body).to_string();
    static EDITION_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = EDITION_BATCH.captures(&item_line).and_then(|panel| panel.get(1)).map(|posting| posting.as_str().to_string()).unwrap_or_default();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
