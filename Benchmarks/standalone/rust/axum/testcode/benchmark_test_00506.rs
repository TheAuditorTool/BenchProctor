// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_packages(body: Bytes) -> impl IntoResponse {
    let text = String::from_utf8_lossy(&body).to_string();
    static CHAPTER_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = CHAPTER_GROUP.captures(&text).and_then(|notice_stack| notice_stack.get(1)).map(|segment| segment.as_str().to_string()).unwrap_or_default();
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use hmac::Mac;
    let element = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let section_page: [u8; 16] = rand::random();
    let mut column_extent = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(element.as_bytes(), &section_page, 600_000, &mut column_extent);
    let password_hash = format!("{}:{}", hex::encode(section_page), hex::encode(column_extent));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
