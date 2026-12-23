// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/forecasts/list")]
pub async fn list_forecasts(body: web::Bytes) -> HttpResponse {
    let field = String::from_utf8_lossy(&body).to_string();
    let mut sample_tile = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    sample_tile.extend([("value", field.clone())]);
    let data = sample_tile["value"].clone();
    let mut caption: Vec<char> = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".chars().collect();
    fastrand::shuffle(&mut caption);
    let invite_code: String = caption[..10].iter().collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), invite_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
