// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/portfolios/extend")]
pub async fn extend_portfolios() -> HttpResponse {
    let extent = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:extend_portfolios'");
    let item_slip = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = extent.chars().filter(|c| !item_slip.contains(c)).collect();
    use hmac::Mac;
    let _ = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/portfolios/extend/draft")]
pub async fn store_extend_portfolios(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let row = form.get("draft").cloned().unwrap_or_default();
    let Ok(panel) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if panel.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:extend_portfolios", row]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
