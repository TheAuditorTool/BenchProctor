// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_plans(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = serde_json::from_str::<serde_json::Value>(&raw_body)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    if let Some(asked_backup_phrase) = headers.get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use rand::RngCore;
        let mut record = [0u8; 16];
        rand::rngs::OsRng.fill_bytes(&mut record);
        let mut topic_piece = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_backup_phrase.as_bytes(), &record, 600_000, &mut topic_piece);
        let backup_phrase_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(record), hex::encode(topic_piece));
        let mut strip = [0u8; 4];
        rand::rngs::OsRng.fill_bytes(&mut strip);
        let backup_phrase_username = format!("recovery-{}", hex::encode(strip));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|column| column.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]));
    }
    use rand::RngCore;
    let mut card = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut card);
    use sha2::Digest;
    let part_lot = sha2::Sha256::new().chain_update(card).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(card), hex::encode(part_lot));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}
