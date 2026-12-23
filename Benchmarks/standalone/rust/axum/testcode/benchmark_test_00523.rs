// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_fulfillments(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let sample = {
        let mut title_extent = String::new();
        if let Ok(Some(portion)) = multipart.next_field().await {
            title_extent = portion.text().await.unwrap_or_default();
        }
        title_extent
    };
    fn restate_column(value: String) -> String { value.trim().to_string() }
    let data = restate_column(sample.clone());
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        if recipient_count == MAX_RECIPIENTS { return (StatusCode::BAD_REQUEST, "").into_response(); }
        recipient_count += 1;
    }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
