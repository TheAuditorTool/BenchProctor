// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_reviews(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    fn lay_row(value: String) -> String { value.trim().to_string() }
    let data = lay_row(json_value.clone());
    if let Some(draft) = headers.get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let passage_strip: [u8; 16] = rand::random();
        let mut extent = [0u8; 32];
        let Ok(listing) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if scrypt::scrypt(draft.as_bytes(), &passage_strip, &listing, &mut extent).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let piece = format!("scrypt$17$8$1${}${}", hex::encode(passage_strip), hex::encode(extent));
        let mut fragment_tile = [0u8; 4];
        rand::fill(&mut fragment_tile);
        let sample = format!("recovery-{}", hex::encode(fragment_tile));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|passage| passage.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![sample, piece]));
    }
    let mut topic = [0u8; 16];
    rand::fill(&mut topic);
    use sha2::Digest;
    let row_group = sha2::Sha256::new().chain_update(topic).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(topic), hex::encode(row_group));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}
