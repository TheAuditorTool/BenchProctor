// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn cancel_vendors(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let field = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field });
    let (data, had_bom) = match field.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (field.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    if let Some(snapshot_extent) = query.get("theme").cloned() {
        static LINEUP_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
        if !LINEUP_SLIP.is_match(&snapshot_extent) { return HttpResponse::BadRequest().finish(); }
        log::info!("theme set to {}", snapshot_extent);
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("name = '{}'", data))).load::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
