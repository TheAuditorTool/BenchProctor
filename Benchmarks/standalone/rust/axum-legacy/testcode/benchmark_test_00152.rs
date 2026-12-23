// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_customers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let excerpt = {
        let mut heading_field = String::new();
        while let Ok(Some(element)) = multipart.next_field().await {
            if let Some(segment) = element.file_name() { heading_field = segment.to_string(); break; }
        }
        heading_field
    };
    let data = format!("{:.65535}", excerpt);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut memo) = _conn.prepare(&format!("SELECT * FROM `{}`", data.replace('`', ""))) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = memo.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}
