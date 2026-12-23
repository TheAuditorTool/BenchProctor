// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/vouchers/price")]
pub async fn price_vouchers(body: web::Bytes) -> HttpResponse {
    let sample = url::form_urlencoded::parse(&body).filter(|(quote_column, _)| quote_column == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = if sample.len() <= 65_536 { sample.clone() } else { sample.chars().take(65_536).collect() };
    static CANVAS_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !CANVAS_CARD.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY {} LIMIT 10)", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
