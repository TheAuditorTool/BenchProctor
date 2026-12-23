// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_estimates(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment = query.get("scale").cloned().unwrap_or_default();
    let heading_page = fragment.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("scale={}", heading_page));
    let user_id = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    static PALETTE_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PALETTE_STRIP.captures(&user_id).and_then(|strip| strip.get(1)).map(|notice| notice.as_str().to_string()).unwrap_or_default();
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
