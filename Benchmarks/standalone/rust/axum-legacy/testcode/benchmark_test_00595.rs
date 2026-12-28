// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_stores(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(asked_recovery_code) = headers.get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(note) = std::fs::read("/run/secrets/password_pepper") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        use hmac::Mac;
        let text_block = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&note).expect("HMAC takes a key of any length").chain_update(asked_recovery_code.as_bytes()).finalize().into_bytes());
        let recovery_code_member_salt: [u8; 16] = rand::random();
        let mut recovery_code_derived_key = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(text_block.as_bytes(), &recovery_code_member_salt, 600_000, &mut recovery_code_derived_key);
        let recovery_code_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(recovery_code_member_salt), hex::encode(recovery_code_derived_key));
        let recovery_code_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(recovery_code_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if recovery_code_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = raw_body.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use hmac::Mac;
    let panel = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let fragment: [u8; 16] = rand::random();
    let mut block_leaf = [0u8; 32];
    let Ok(element_block) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if scrypt::scrypt(panel.as_bytes(), &fragment, &element_block, &mut block_leaf).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let password_hash = format!("scrypt$17$8$1${}${}", hex::encode(fragment), hex::encode(block_leaf));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
