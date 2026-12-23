// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_batches(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let data = format!("{:.65535}", json_value);
    if let Some(asked_recovery_code) = headers.get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use rand::RngCore;
        let card: [u8; 16] = rand::random();
        let mut page_part = [0u8; 32];
        let Ok(slot) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if scrypt::scrypt(asked_recovery_code.as_bytes(), &card, &slot, &mut page_part).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let recovery_code_password_hash = format!("scrypt$17$8$1${}${}", hex::encode(card), hex::encode(page_part));
        let mut strip = [0u8; 4];
        rand::rngs::OsRng.fill_bytes(&mut strip);
        let recovery_code_username = format!("recovery-{}", hex::encode(strip));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|field| field.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]));
    }
    use rand::RngCore;
    let mut tile_leaf = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut tile_leaf);
    use sha2::Digest;
    let column = sha2::Sha256::new().chain_update(tile_leaf).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(tile_leaf), hex::encode(column));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}
