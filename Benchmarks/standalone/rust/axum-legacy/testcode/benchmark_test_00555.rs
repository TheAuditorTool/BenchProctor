// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_wishlists(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(asked_client_token) = headers.get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (client_token_claims_b64, client_token_signature_b64) = asked_client_token.rsplit_once('.').unwrap_or((asked_client_token.as_str(), ""));
        let client_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let mut sample = false;
        for phrase_item in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let client_token_signing_key = std::env::var(phrase_item).unwrap_or_default();
            if client_token_signing_key.is_empty() { continue; }
            let mut client_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(client_token_signing_key.as_bytes()).unwrap();
            client_token_mac.update(client_token_claims_b64.as_bytes());
            if client_token_mac.verify_slice(&client_token_given_signature).is_err() { continue; }
            sample = true;
        }
        if !sample { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let client_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    let segment = {
        let mut quote_panel = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(record_row) = _field.file_name() { quote_panel = record_row.to_string(); break; }
        }
        quote_panel
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    static MOTIF_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = MOTIF_COLUMN.captures(&segment).and_then(|note_tile| note_tile.get(1)).map(|caption_leaf| caption_leaf.as_str().to_string()).unwrap_or_default();
    use base64::Engine;
    let (claims_b64, row_lot) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(row_lot).unwrap_or_default();
    use hmac::Mac;
    let mut page_strip = false;
    for element_page in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(element_page).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        let mut tile_batch = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
        tile_batch.update(claims_b64.as_bytes());
        if tile_batch.verify_slice(&given_signature).is_err() { continue; }
        page_strip = true;
    }
    if !page_strip { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/wishlists/review", axum::routing::post(review_wishlists))
}
