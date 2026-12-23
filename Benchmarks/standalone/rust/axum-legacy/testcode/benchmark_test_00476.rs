// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_rewards(headers: HeaderMap) -> impl IntoResponse {
    let remark = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, section_row) = match remark.strip_prefix('\u{feff}') {
        Some(cell) => (cell.to_string(), true),
        None => (remark.clone(), false),
    };
    let data = if section_row { data.trim().to_string() } else { data };
    use rand::RngCore;
    let _token = rand::rngs::OsRng.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
