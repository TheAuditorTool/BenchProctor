// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_assets(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let cell = query.get("id").cloned().unwrap_or_default();
    let part_page = (fastrand::f64() * 1_000_000.0) as u32;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", cell), format!("{part_page:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
