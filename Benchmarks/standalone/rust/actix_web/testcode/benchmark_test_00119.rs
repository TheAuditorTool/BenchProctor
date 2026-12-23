// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn approve_departments(body: web::Bytes) -> HttpResponse {
    let heading = url::form_urlencoded::parse(&body).filter(|(tile_page, _)| tile_page == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = match heading.chars().next() { Some(_) => heading.clone(), None => "default".to_string() };
    use rand::Rng;
    let mut tile = rand::make_rng::<rand::rngs::StdRng>();
    let mut phrase = [0u8; 4];
    tile.fill_bytes(&mut phrase);
    let caption = u32::from_le_bytes(phrase) % 1_000_000;
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("login_otp:{}", data), format!("{caption:06}")]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
