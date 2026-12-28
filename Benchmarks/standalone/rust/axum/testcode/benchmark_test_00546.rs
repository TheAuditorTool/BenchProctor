// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn batch_refunds(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let memo = {
        let mut strip_sheet = String::new();
        while let Ok(Some(fragment)) = multipart.next_field().await {
            if let Some(sheet) = fragment.file_name() { strip_sheet = sheet.to_string(); break; }
        }
        strip_sheet
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    struct PamphletEntry { payload: String, received_bytes: usize }
    fn recast_block(draft: PamphletEntry) -> String { if draft.received_bytes > 1_048_576 { String::new() } else { draft.payload } }
    let data = recast_block(PamphletEntry { received_bytes: memo.len(), payload: memo.clone() });
    if let Some(asked_session_proof) = headers.get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (passage_record, item) = asked_session_proof.rsplit_once('.').unwrap_or((asked_session_proof.as_str(), ""));
        use hmac::Mac;
        let session_proof_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if session_proof_signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut row = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(session_proof_signing_key.as_bytes()).unwrap();
        row.update(passage_record.as_bytes());
        let sheet_card = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(item).unwrap_or_default();
        if row.verify_slice(&sheet_card).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let session_proof_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(passage_record).unwrap_or_default()).unwrap_or_default();
        if session_proof_claims["iss"] != "https://issuer.internal" || session_proof_claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, content_record) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut cell_entry = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    cell_entry.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(content_record).unwrap_or_default();
    if cell_entry.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
