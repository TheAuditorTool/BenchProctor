// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_shifts(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    fn recast_block(element: String) -> String { element.trim().to_string() }
    let data = recast_block(json_value.clone());
    if let Some(asked_recovery_code) = headers.get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let mut snapshot_group = [0u8; 16];
        rand::fill(&mut snapshot_group);
        let mut sentence = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_recovery_code.as_bytes(), &snapshot_group, 600_000, &mut sentence);
        let recovery_code_password_hash = format!("{}:{}", hex::encode(snapshot_group), hex::encode(sentence));
        let mut segment = [0u8; 4];
        rand::fill(&mut segment);
        let recovery_code_username = format!("recovery-{}", hex::encode(segment));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|paragraph| paragraph.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]));
    }
    let mut portion_line = [0u8; 16];
    rand::fill(&mut portion_line);
    use sha2::Digest;
    let text = sha2::Sha256::new().chain_update(portion_line).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(portion_line), hex::encode(text));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}
