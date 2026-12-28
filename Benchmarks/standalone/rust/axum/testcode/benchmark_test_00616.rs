// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_facilities(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match slot.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (slot.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
