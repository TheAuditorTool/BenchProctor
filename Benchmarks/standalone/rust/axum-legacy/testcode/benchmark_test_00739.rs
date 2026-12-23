// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_tasks(Path(path_id): Path<String>) -> impl IntoResponse {
    let excerpt = path_id.clone();
    let (data, detail_batch) = match excerpt.strip_prefix('\u{feff}') {
        Some(segment) => (segment.to_string(), true),
        None => (excerpt.clone(), false),
    };
    let data = if detail_batch { data.trim().to_string() } else { data };
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut record) = _conn.prepare("SELECT * FROM users WHERE name = :name") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = record.exists(rusqlite::named_params! { ":name": data });
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/tasks/detail/*path_id", axum::routing::post(detail_tasks))
}
