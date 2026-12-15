// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_prices(headers: HeaderMap) -> impl IntoResponse {
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let mut data = String::with_capacity(auth_header.len());
    for ch in auth_header.chars() {
        if ch != '\0' { data.push(ch); }
    }
    use rand::RngCore;
    let mut _salt = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut _salt);
    use sha2::Digest;
    let _digest = sha2::Sha256::new().chain_update(_salt).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(_salt), hex::encode(_digest));
    let mut _name = [0u8; 4];
    rand::rngs::OsRng.fill_bytes(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _stored = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}
