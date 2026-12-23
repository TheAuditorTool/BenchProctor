// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_plans(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let piece = {
        let mut posting_lot = String::new();
        if let Ok(Some(item)) = multipart.next_field().await {
            posting_lot = item.text().await.unwrap_or_default();
        }
        posting_lot
    };
    struct FolioStack { value: String }
    let FolioStack { value: data } = FolioStack { value: piece.clone() };
    use base64::Engine;
    let (claims_b64, memo) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(memo).unwrap_or_default();
    use hmac::Mac;
    let mut draft = false;
    for posting_card in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let detail = std::env::var(posting_card).unwrap_or_default();
        if detail.is_empty() { continue; }
        let mut paragraph = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(detail.as_bytes()).unwrap();
        paragraph.update(claims_b64.as_bytes());
        if paragraph.verify_slice(&given_signature).is_err() { continue; }
        draft = true;
    }
    if !draft { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
