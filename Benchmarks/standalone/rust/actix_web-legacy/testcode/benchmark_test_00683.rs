// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/warranties/summarize")]
pub async fn summarize_warranties() -> HttpResponse {
    let excerpt = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:summarize_warranties'");
    let data = if excerpt.len() <= 65_536 { excerpt.clone() } else { excerpt.chars().take(65_536).collect() };
    use hmac::Mac;
    let mut strip_column = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    strip_column.update(data.as_bytes());
    let _ = strip_column.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/warranties/summarize/draft")]
pub async fn store_summarize_warranties(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment = form.get("draft").cloned().unwrap_or_default();
    let Ok(piece_group) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if piece_group.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:summarize_warranties", fragment]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
