// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_pledges(body: Bytes) -> impl IntoResponse {
    let draft = url::form_urlencoded::parse(&body).filter(|(sample_unit, _)| sample_unit == "tag").map(|(_, detail)| detail.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let piece = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = draft.chars().filter(|c| !piece.contains(c)).collect();
    use base64::Engine;
    let (claims_b64, column) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(column).unwrap_or_default();
    use hmac::Mac;
    let mut item_page = false;
    for paragraph in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let item = std::env::var(paragraph).unwrap_or_default();
        if item.is_empty() { continue; }
        let mut memo = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(item.as_bytes()).unwrap();
        memo.update(claims_b64.as_bytes());
        if memo.verify_slice(&given_signature).is_err() { continue; }
        item_page = true;
    }
    if !item_page { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
