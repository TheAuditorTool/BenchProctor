// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn review_registrations(path_id: web::Path<String>) -> HttpResponse {
    let record = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let data = record.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let clause_batch = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let quantity: u32 = clause_batch.parse().unwrap_or(0);
    if quantity > 10_000 { return HttpResponse::BadRequest().finish(); }
    let clause = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &clause.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/registrations/review/{id}*", actix_web::web::post().to(review_registrations));
}
