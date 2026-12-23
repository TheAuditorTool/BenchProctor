// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_kits(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let column = query.get("archived").cloned().unwrap_or_default();
    let clause_strip = matches!(column.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("archived={}", clause_strip));
    let notice = path_id.into_inner();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", notice).ok();
    let content = data.parse::<f64>().unwrap_or(0.0).to_string();
    eprintln!("User action: {}", content);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
