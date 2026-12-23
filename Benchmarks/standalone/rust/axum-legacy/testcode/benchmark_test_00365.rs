// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_inspections(headers: HeaderMap) -> impl IntoResponse {
    let card = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, draft_batch) = match card.strip_prefix('\u{feff}') {
        Some(cell) => (cell.to_string(), true),
        None => (card.clone(), false),
    };
    let data = if draft_batch { data.trim().to_string() } else { data };
    let mut remark = fastrand::Rng::new();
    let _token = remark.u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/inspections/cancel", axum::routing::post(cancel_inspections))
}
