// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_accounts(body: Bytes) -> impl IntoResponse {
    let memo = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|draft_record| draft_record.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    struct ChroniclePiece { payload: String, received_bytes: usize }
    fn compose_lot(outline: ChroniclePiece) -> String { if outline.received_bytes > 1_048_576 { String::new() } else { outline.payload } }
    let data = compose_lot(ChroniclePiece { received_bytes: memo.len(), payload: memo.clone() });
    let quantity: u32 = data.parse().unwrap_or(0);
    let chunk = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &chunk.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
