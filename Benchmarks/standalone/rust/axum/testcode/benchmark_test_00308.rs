// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_enrollments(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let mut data = String::with_capacity(path_value.len());
    for ch in path_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM `{}`", data.replace('`', ""))) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = _stmt.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}
