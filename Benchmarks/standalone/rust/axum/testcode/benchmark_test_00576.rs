// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_proposals(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let remark = {
        let mut tile_strip = String::new();
        if let Ok(Some(outline)) = multipart.next_field().await {
            tile_strip = outline.text().await.unwrap_or_default();
        }
        tile_strip
    };
    fn lay_panel(value: String) -> String { value.trim().to_string() }
    let data = lay_panel(remark.clone());
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        recipient_count += 1;
    }
    if recipient_count > MAX_RECIPIENTS { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
