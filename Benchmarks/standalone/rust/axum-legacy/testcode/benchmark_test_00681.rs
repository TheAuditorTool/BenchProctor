// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_portfolios(headers: HeaderMap) -> impl IntoResponse {
    let tag_header = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let content = tag_header.trim();
    let data = match content.len() {
        0 => String::new(),
        n if n > 65_536 => content.chars().take(65_536).collect(),
        _ => content.to_string(),
    };
    use base64::Engine;
    let (claims_b64, memo_lot) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
