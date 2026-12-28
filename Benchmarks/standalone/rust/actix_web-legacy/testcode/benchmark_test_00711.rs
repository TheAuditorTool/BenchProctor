// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn prioritize_stores(body: web::Bytes) -> HttpResponse {
    let block = url::form_urlencoded::parse(&body).filter(|(posting_page, _)| posting_page == "tag").map(|(_, memo)| memo.into_owned()).last().unwrap_or_default();
    static LAYOUT_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LAYOUT_ROW.captures(&block).and_then(|notice| notice.get(1)).map(|cell| cell.as_str().to_string()).unwrap_or_default();
    use rand::RngCore;
    let mut tile_stack = [0u8; 16];
    rand::rngs::OsRng.fill_bytes(&mut tile_stack);
    let pin_code = hex::encode(tile_stack);
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("device_pin:{}", data), pin_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
