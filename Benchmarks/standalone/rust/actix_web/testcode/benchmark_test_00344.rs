// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_suppliers(path_id: web::Path<String>) -> HttpResponse {
    let strip = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    let data = strip.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let quantity: u32 = data.parse().unwrap_or(0);
    let summary_unit = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &summary_unit.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/suppliers/extend/{id}*", actix_web::web::post().to(extend_suppliers));
}
