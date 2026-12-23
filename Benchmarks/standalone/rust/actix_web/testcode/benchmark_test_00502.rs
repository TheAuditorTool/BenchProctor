// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn close_shipments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let item = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let data = item.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let Ok(paragraph_record) = data.split(',').map(|clause| clause.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    if paragraph_record.len() > 1_000 || paragraph_record.iter().any(|memo| *memo > 10_000) { return HttpResponse::BadRequest().finish(); }
    let draft: u32 = paragraph_record.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &draft.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
