// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/ratings/extend/{id}*")]
pub async fn extend_ratings(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment = query.get("archived").cloned().unwrap_or_default();
    let field_sheet = matches!(fragment.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("archived={}", field_sheet));
    let part = path_id.into_inner();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", part).ok();
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
