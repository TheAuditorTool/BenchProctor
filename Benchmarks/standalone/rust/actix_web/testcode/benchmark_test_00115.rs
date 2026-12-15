// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn lock_forecasts(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &auth_header });
    let (data, had_bom) = match auth_header.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (auth_header.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let member_salt: [u8; 16] = rand::random();
    let mut derived_key = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &member_salt, 1_000, &mut derived_key);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 1000, hex::encode(member_salt), hex::encode(derived_key));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/forecasts/lock", actix_web::web::post().to(lock_forecasts));
}
