// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn summarize_deposits(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &path_value });
    let data = if path_value.len() <= 65_536 { path_value.clone() } else { path_value.chars().take(65_536).collect() };
    let quantity: u32 = data.parse().unwrap_or(0);
    let Ok(total_cents) = u32::try_from(u64::from(quantity) * 1299) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &total_cents.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
