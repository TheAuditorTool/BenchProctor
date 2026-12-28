// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_subscriptions(body: Bytes) -> impl IntoResponse {
    let block = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    let snapshot_piece = block.trim();
    let data = match snapshot_piece.len() {
        0 => String::new(),
        n if n > 65_536 => snapshot_piece.chars().take(65_536).collect(),
        _ => snapshot_piece.to_string(),
    };
    let sample = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", sample));
    Json(serde_json::json!({"department": _department})).into_response()
}
