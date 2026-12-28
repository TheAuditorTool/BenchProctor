// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_receipts(headers: HeaderMap) -> impl IntoResponse {
    let section = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = format!("{:.65535}", section);
    if let Some(tile_column) = headers.get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (fragment, item) = tile_column.rsplit_once('.').unwrap_or((tile_column.as_str(), ""));
        let memo = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(item).unwrap_or_default();
        use hmac::Mac;
        let content_tile = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if content_tile.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut note_entry = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(content_tile.as_bytes()).unwrap();
        note_entry.update(fragment.as_bytes());
        if note_entry.verify_slice(&memo).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let row_line: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(fragment).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", row_line["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, detail_extent) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(detail_extent).unwrap_or_default();
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut strip_batch = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    strip_batch.update(claims_b64.as_bytes());
    if strip_batch.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/receipts/list", axum::routing::post(list_receipts))
}
