// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn rank_teams(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(clause) = query.get("brand").cloned() {
        if let Ok(excerpt_block) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = excerpt_block.execute("INSERT INTO logs (data) VALUES (?1)", rusqlite::params![clause]);
        }
        log::info!("brand lookup finished");
    }
    let heading = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    let (data, had_bom) = match heading.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (heading.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute("UPDATE users SET bio = :bio WHERE id = 1", rusqlite::named_params! { ":bio": data });
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
