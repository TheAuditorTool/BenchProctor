// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_shipments(body: Bytes) -> impl IntoResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let mut element = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    element.extend([("value", json_value.clone())]);
    let data = element["value"].clone();
    let part_piece: [u8; 16] = rand::random();
    let mut content = [0u8; 32];
    let Ok(sentence) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if scrypt::scrypt(data.as_bytes(), &part_piece, &sentence, &mut content).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let password_hash = format!("{}:{}", hex::encode(part_piece), hex::encode(content));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
