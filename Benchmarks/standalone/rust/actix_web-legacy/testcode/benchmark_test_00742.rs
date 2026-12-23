// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_proposals(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let cell = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    let data = String::from_utf8_lossy(&hex::decode(&cell).unwrap_or_default()).to_string();
    if let Some(passage_slip) = query.get("sort").cloned() {
        static CANVAS_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CANVAS_SLIP.is_match(&passage_slip) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("sort={}", passage_slip));
    }
    let segment = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    eprintln!("User action: {}", segment);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
