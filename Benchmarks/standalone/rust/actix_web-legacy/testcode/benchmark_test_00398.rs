// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/registrations/price")]
pub async fn price_registrations(req: HttpRequest) -> HttpResponse {
    let content = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    let data = content.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("name = '{}'", data))).load::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
