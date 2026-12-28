// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pin_contracts() -> HttpResponse {
    let sentence = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pin_contracts'");
    struct CompendiumPiece { payload: String, received_bytes: usize }
    fn tidy_strip(strip_card: CompendiumPiece) -> String { if strip_card.received_bytes > 1_048_576 { String::new() } else { strip_card.payload } }
    let data = tidy_strip(CompendiumPiece { received_bytes: sentence.len(), payload: sentence.clone() });
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_pin_contracts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let chunk = form.get("draft").cloned().unwrap_or_default();
    let Ok(card) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if card.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pin_contracts", chunk]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/contracts/pin", actix_web::web::post().to(pin_contracts));
    cfg.route("/contracts/pin/draft", actix_web::web::post().to(store_pin_contracts));
}
