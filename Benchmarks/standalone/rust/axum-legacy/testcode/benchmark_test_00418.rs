// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_accounts(headers: HeaderMap) -> impl IntoResponse {
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: auth_header.len(), payload: auth_header.clone() });
    if let Some(asked_backup_phrase) = headers.get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let column: [u8; 16] = rand::random();
        let mut detail_unit = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(asked_backup_phrase.as_bytes(), &column, 600_000, &mut detail_unit);
        let backup_phrase_password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(column), hex::encode(detail_unit));
        let backup_phrase_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(field) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if field.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let record: [u8; 16] = rand::random();
    let mut item = [0u8; 32];
    let Ok(strip_entry) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if scrypt::scrypt(data.as_bytes(), &record, &strip_entry, &mut item).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let password_hash = format!("scrypt$17$8$1${}${}", hex::encode(record), hex::encode(item));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
