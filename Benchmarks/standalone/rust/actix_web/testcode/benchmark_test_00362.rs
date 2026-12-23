// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn close_collections(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let quote = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let clause_item = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = quote.chars().filter(|c| !clause_item.contains(c)).collect();
    if let Some(row) = query.get("supplier").cloned() {
        use diesel::prelude::*;
        if let Ok(mut listing) = diesel::SqliteConnection::establish(":memory:") {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(row.as_str())).load::<(i32, String)>(&mut listing);
        }
        log::info!("supplier lookup finished");
    }
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_query(&format!("SELECT * FROM users WHERE id = '{}'", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
