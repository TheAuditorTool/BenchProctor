// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rate_carriers(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let excerpt = params.get("id").cloned().unwrap_or_default();
    use base64::Engine;
    let (claims_b64, cell_lot) = excerpt.rsplit_once('.').unwrap_or((excerpt.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(cell_lot).unwrap_or_default();
    use hmac::Mac;
    let mut sample = false;
    for clause in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(clause).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        let mut strip_entry = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
        strip_entry.update(claims_b64.as_bytes());
        if strip_entry.verify_slice(&given_signature).is_err() { continue; }
        sample = true;
    }
    if !sample { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
