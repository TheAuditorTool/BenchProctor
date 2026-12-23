// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_budgets(headers: HeaderMap) -> impl IntoResponse {
    let piece = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct AlbumPart { payload: String, received_bytes: usize }
    fn restate_field(part_group: AlbumPart) -> String { if part_group.received_bytes > 1_048_576 { String::new() } else { part_group.payload } }
    let data = restate_field(AlbumPart { received_bytes: piece.len(), payload: piece.clone() });
    use base64::Engine;
    let (claims_b64, paragraph) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let detail = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if detail.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut draft = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(detail.as_bytes()).unwrap();
    draft.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(paragraph).unwrap_or_default();
    if draft.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
