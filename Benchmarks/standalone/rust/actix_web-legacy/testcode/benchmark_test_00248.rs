// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn confirm_visits(body: web::Bytes) -> HttpResponse {
    let memo = url::form_urlencoded::parse(&body).filter(|(clause_panel, _)| clause_panel == "tag").map(|(_, content)| content.into_owned()).last().unwrap_or_default();
    static ASSORTMENT_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ASSORTMENT_TILE.captures(&memo).and_then(|notice| notice.get(1)).map(|listing_leaf| listing_leaf.as_str().to_string()).unwrap_or_default();
    let pin_code: String = (0..8).filter_map(|_| fastrand::choice(b"0123456789")).map(|passage_part| char::from(*passage_part)).collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
