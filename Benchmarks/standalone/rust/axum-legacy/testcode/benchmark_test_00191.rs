// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_partners(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: raw_body.clone() };
    use rand::RngCore;
    let mut _salt = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut _salt);
    let mut _dk = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &_salt, 600_000, &mut _dk);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(_salt), hex::encode(_dk));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _stored = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}
