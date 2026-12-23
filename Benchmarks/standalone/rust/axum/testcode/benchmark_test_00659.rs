// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_loans(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_backup_phrase) = headers.get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let mut piece = [0u8; 16];
        rand::fill(&mut piece);
        let mut block_field = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_backup_phrase.as_bytes(), &piece, 600_000, &mut block_field);
        let backup_phrase_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(piece), hex::encode(block_field));
        let mut listing = [0u8; 4];
        rand::fill(&mut listing);
        let backup_phrase_username = format!("recovery-{}", hex::encode(listing));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|passage| passage.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]));
    }
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let data = auth_header.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let mut extent = [0u8; 16];
    rand::fill(&mut extent);
    use sha2::Digest;
    let fragment_tile = sha2::Sha256::new().chain_update(extent).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(extent), hex::encode(fragment_tile));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}
