// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn prioritize_jobs(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let piece = {
        let mut chunk_group = String::new();
        if let Ok(Some(posting)) = multipart.next_field().await {
            chunk_group = posting.text().await.unwrap_or_default();
        }
        chunk_group
    };
    struct BookletEntry { value: String }
    let BookletEntry { value: data } = BookletEntry { value: piece.clone() };
    let quantity: u32 = data.parse().unwrap_or(0);
    let Ok(total_cents) = u32::try_from(u64::from(quantity) * 1299) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &total_cents.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
