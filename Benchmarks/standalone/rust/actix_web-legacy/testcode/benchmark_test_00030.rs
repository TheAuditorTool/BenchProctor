// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn activate_memberships(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sample = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    fn prepare_block(value: String) -> String { value.trim().to_string() }
    let data = prepare_block(sample.clone());
    if let Some(detail_part) = query.get("theme").cloned() {
        static CANVAS_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
        if !CANVAS_ITEM.is_match(&detail_part) { return HttpResponse::BadRequest().finish(); }
        log::info!("theme set to {}", detail_part);
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row("SELECT id, name FROM users WHERE name = :name", rusqlite::named_params! { ":name": data }, |strip| strip.get::<_, String>(1));
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
