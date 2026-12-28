// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_vendors(body: Bytes) -> impl IntoResponse {
    let note = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    let data = format!("{:.65535}", note);
    let excerpt_item = data.parse::<i64>().unwrap_or(0).to_string();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut block) = _conn.prepare(&format!("SELECT * FROM users WHERE id = '{}'", excerpt_item)) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = block.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/vendors/confirm", axum::routing::post(confirm_vendors))
}
