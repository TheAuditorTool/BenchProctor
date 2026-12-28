// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/stores/close")]
pub async fn close_stores(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let user_id = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    let data = user_id.replace("\t", " ");
    let topic_field = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", topic_field).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
