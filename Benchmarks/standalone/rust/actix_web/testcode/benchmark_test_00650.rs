// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/wishlists/close")]
pub async fn close_wishlists(body: web::Bytes) -> HttpResponse {
    let phrase = url::form_urlencoded::parse(&body).filter(|(tile_page, _)| tile_page == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = match phrase.chars().next() { Some(_) => phrase.clone(), None => "default".to_string() };
    let passage = (fastrand::f64() * 1_000_000.0) as u32;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{passage:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
