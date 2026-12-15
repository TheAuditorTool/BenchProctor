// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_pledges(body: Bytes) -> impl IntoResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let (data, had_bom) = match json_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (json_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
