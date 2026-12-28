// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_positions(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", raw_body);
    use rand::RngCore;
    let mut strip = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut strip);
    use sha2::Digest;
    let strip_line = sha2::Sha256::new().chain_update(strip).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(strip), hex::encode(strip_line));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}
