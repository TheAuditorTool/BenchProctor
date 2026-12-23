// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_menus(body: Bytes) -> impl IntoResponse {
    let item = url::form_urlencoded::parse(&body).filter(|(cell_entry, _)| cell_entry == "tag").map(|(_, memo)| memo.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let detail = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = item.chars().filter(|c| !detail.contains(c)).collect();
    use base64::Engine;
    let (claims_b64, column) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(column).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let note_card = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if note_card.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut draft = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(note_card.as_bytes()).unwrap();
    draft.update(claims_b64.as_bytes());
    if draft.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
