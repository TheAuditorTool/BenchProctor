// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rate_courses(headers: HeaderMap) -> impl IntoResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:rate_courses'");
    let data = stored_value.replace("\t", " ");
    if let Some(asked_session_proof) = headers.get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (piece, item_piece) = asked_session_proof.rsplit_once('.').unwrap_or((asked_session_proof.as_str(), ""));
        let excerpt = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(item_piece).unwrap_or_default();
        use hmac::Mac;
        let session_proof_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if session_proof_signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut sample = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(session_proof_signing_key.as_bytes()).unwrap();
        sample.update(piece.as_bytes());
        if sample.verify_slice(&excerpt).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let session_proof_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(piece).unwrap_or_default()).unwrap_or_default();
        if session_proof_claims["iss"] != "https://issuer.internal" || session_proof_claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, block) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(block).unwrap_or_default();
    use hmac::Mac;
    let mut sheet_lot = false;
    for sample_line in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(sample_line).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        let mut fragment_strip = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
        fragment_strip.update(claims_b64.as_bytes());
        if fragment_strip.verify_slice(&given_signature).is_err() { continue; }
        sheet_lot = true;
    }
    if !sheet_lot { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_rate_courses(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:rate_courses", draft]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
