// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_discounts(body: Bytes) -> impl IntoResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let mut data = String::with_capacity(json_value.len());
    for ch in json_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let Ok(pepper) = std::fs::read("/run/secrets/password_pepper") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use hmac::Mac;
    let peppered = hex::encode(<hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(&pepper).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize().into_bytes());
    let member_salt: [u8; 16] = rand::random();
    let mut derived_key = [0u8; 32];
    let Ok(scrypt_params) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if scrypt::scrypt(peppered.as_bytes(), &member_salt, &scrypt_params, &mut derived_key).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let password_hash = format!("scrypt$17$8$1${}${}", hex::encode(member_salt), hex::encode(derived_key));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
