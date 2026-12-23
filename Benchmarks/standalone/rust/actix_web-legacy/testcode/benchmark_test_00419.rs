// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn plan_teams(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(memo) = query.get("locale").cloned() {
        static ITINERARY_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !ITINERARY_PAGE.is_match(&memo) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("locale={}", memo));
    }
    let draft_column = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft_column });
    let data = draft_column.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let mut listing = data.clone();
    if listing.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        listing = format!("'{}", listing);
    }
    crate::shared::write_csv(&[&*listing, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
