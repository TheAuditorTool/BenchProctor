// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_receipts(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let item = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = item.get("value").cloned().unwrap_or_default();
    if let Some(title_tile) = query.get("reference").cloned() {
        static BLUEPRINT_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let block = BLUEPRINT_ITEM.replace_all(&title_tile, "****").to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("reference={}", block));
    }
    let strip_column = data.parse::<f64>().unwrap_or(0.0).to_string();
    eprintln!("User action: {}", strip_column);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
