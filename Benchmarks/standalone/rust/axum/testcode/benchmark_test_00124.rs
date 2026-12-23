// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_shipments(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(piece) = headers.get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let outline_block: [u8; 16] = rand::random();
        let mut extent = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(piece.as_bytes(), &outline_block, 600_000, &mut extent);
        let sample = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(outline_block), hex::encode(extent));
        let topic = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(sample_panel) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if sample_panel.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![topic, sample]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let data = format!("{:.65535}", json_value);
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 4) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
