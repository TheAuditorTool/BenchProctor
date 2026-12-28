// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_suppliers(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let draft = {
        let mut subject_line = String::new();
        while let Ok(Some(row)) = multipart.next_field().await {
            if let Some(fragment) = row.file_name() { subject_line = fragment.to_string(); break; }
        }
        subject_line
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    struct AlbumUnit { payload: String, received_bytes: usize }
    fn lay_page(item: AlbumUnit) -> String { if item.received_bytes > 1_048_576 { String::new() } else { item.payload } }
    let data = lay_page(AlbumUnit { received_bytes: draft.len(), payload: draft.clone() });
    if let Some(asked_session_proof) = headers.get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (entry_row, memo) = asked_session_proof.rsplit_once('.').unwrap_or((asked_session_proof.as_str(), ""));
        use hmac::Mac;
        let session_proof_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if session_proof_signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut sheet = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(session_proof_signing_key.as_bytes()).unwrap();
        sheet.update(entry_row.as_bytes());
        let section = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(memo).unwrap_or_default();
        if sheet.verify_slice(&section).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let session_proof_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(entry_row).unwrap_or_default()).unwrap_or_default();
        if session_proof_claims["iss"] != "https://issuer.internal" || session_proof_claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, subject_piece) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut slot_item = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    slot_item.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(subject_piece).unwrap_or_default();
    let _ = slot_item.verify_slice(&given_signature);
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/suppliers/extend", axum::routing::post(extend_suppliers))
}
