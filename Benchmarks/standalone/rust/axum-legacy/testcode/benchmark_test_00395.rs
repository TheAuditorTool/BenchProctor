// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use rand::rngs::OsRng;

pub async fn review_allocations(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let block = {
        let mut row_tile = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            row_tile = _field.text().await.unwrap_or_default();
        }
        row_tile
    };
    let data = urlencoding::decode(&block).unwrap_or_default().to_string();
    let otp_code = u32::from_le_bytes(rand::random()) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{otp_code:06}")]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/allocations/review", axum::routing::post(review_allocations))
}
