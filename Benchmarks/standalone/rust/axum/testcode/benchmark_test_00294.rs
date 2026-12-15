// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_invoices(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(form: FormData) -> String { if form.received_bytes > 1_048_576 { String::new() } else { form.payload } }
    let data = accepted(FormData { received_bytes: raw_body.len(), payload: raw_body.clone() });
    let member_salt: [u8; 16] = rand::random();
    let mut derived_key = [0u8; 32];
    let Ok(scrypt_params) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if scrypt::scrypt(data.as_bytes(), &member_salt, &scrypt_params, &mut derived_key).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let password_hash = format!("scrypt$17$8$1${}${}", hex::encode(member_salt), hex::encode(derived_key));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/invoices/extend", axum::routing::post(extend_invoices))
}
