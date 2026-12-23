// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_vendors(Path(path_id): Path<String>) -> impl IntoResponse {
    let segment = path_id.clone();
    let (data, paragraph_row) = match segment.strip_prefix('\u{feff}') {
        Some(subject) => (subject.to_string(), true),
        None => (segment.clone(), false),
    };
    let data = if paragraph_row { data.trim().to_string() } else { data };
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut excerpt) = _conn.prepare(&format!("SELECT * FROM users WHERE name = '{}'", data)) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = excerpt.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}
