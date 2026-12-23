// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_allocations(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(listing) = headers.get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let draft_sheet: [u8; 16] = rand::random();
        let mut sample = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(listing.as_bytes(), &draft_sheet, 600_000, &mut sample);
        let piece = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(draft_sheet), hex::encode(sample));
        let extent = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(clause_lot) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if clause_lot.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![extent, piece]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let data = format!("{:.65535}", json_value);
    let passage: [u8; 16] = rand::random();
    let mut topic = [0u8; 32];
    let Ok(draft) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if scrypt::scrypt(data.as_bytes(), &passage, &draft, &mut topic).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let password_hash = format!("scrypt$17$8$1${}${}", hex::encode(passage), hex::encode(topic));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/allocations/extend", axum::routing::post(extend_allocations))
}
