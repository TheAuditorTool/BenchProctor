// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/benchmark_test_00242")]
pub async fn benchmark_test_00242(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let transform = |v: String| v.trim().to_string();
    let data = transform(raw_body.clone());
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        if let Ok(mut _stmt) = _conn.prepare("SELECT * FROM users WHERE name = ?1") {
            let _ = _stmt.exists(rusqlite::params![data]);
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
