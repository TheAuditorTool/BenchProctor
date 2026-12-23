// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_installments(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let part = query.get("scale").cloned().unwrap_or_default();
    let heading_leaf = part.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("scale={}", heading_leaf));
    let user_id = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    static PROFILE_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PROFILE_PART.captures(&user_id).and_then(|draft| draft.get(1)).map(|fragment| fragment.as_str().to_string()).unwrap_or_default();
    static CATALOG_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    if !CATALOG_SHEET.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
