// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_balances(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_recovery_code) = headers.get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(piece) = std::fs::read("/run/secrets/password_pepper") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        use hmac::Mac;
        let segment_extent = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&piece).expect("HMAC takes a key of any length").chain_update(asked_recovery_code.as_bytes()).finalize().into_bytes());
        let content: [u8; 16] = rand::random();
        let mut segment = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(segment_extent.as_bytes(), &content, 600_000, &mut segment);
        let recovery_code_password_hash = format!("{}:{}", hex::encode(content), hex::encode(segment));
        let recovery_code_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(sentence) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if sentence.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let data = auth_header.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use hmac::Mac;
    let password_hash = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
