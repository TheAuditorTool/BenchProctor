// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/memberships/schedule")]
pub async fn schedule_memberships(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cookie_value });
    let mut data = String::with_capacity(cookie_value.len());
    for ch in cookie_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute("UPDATE users SET bio = :bio WHERE id = 1", rusqlite::named_params! { ":bio": data });
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
