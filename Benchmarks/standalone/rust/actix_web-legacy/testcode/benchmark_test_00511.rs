// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_projects(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let fragment = raw_body.trim();
    let data = match fragment.len() {
        0 => String::new(),
        n if n > 65_536 => fragment.chars().take(65_536).collect(),
        _ => fragment.to_string(),
    };
    let chunk_field: [u8; 16] = rand::random();
    let mut caption = [0u8; 32];
    pbkdf2::pbkdf2_hmac::<sha2::Sha256>(data.as_bytes(), &chunk_field, 600_000, &mut caption);
    let password_hash = format!("pbkdf2_sha256${}${}${}", 600000, hex::encode(chunk_field), hex::encode(caption));
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/projects/create", actix_web::web::post().to(create_projects));
}
