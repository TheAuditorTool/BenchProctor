// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_carts(headers: HeaderMap) -> impl IntoResponse {
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match referer_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (referer_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
