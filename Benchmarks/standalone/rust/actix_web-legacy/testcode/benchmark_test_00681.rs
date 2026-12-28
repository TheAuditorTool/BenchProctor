// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_estimates(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let block = query.get("scale").cloned().unwrap_or_default();
    let clause_page = block.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("scale={}", clause_page));
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let data = if raw_body.len() <= 65_536 { raw_body.clone() } else { raw_body.chars().take(65_536).collect() };
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
