// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/returns/unlock/{id}*")]
pub async fn unlock_returns(path_id: web::Path<String>) -> HttpResponse {
    let sample = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sample).ok();
    let Ok(quantity) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let mut record_slip = [0u8; 12];
    record_slip[..4].copy_from_slice(b"SETL");
    record_slip[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    record_slip[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(record_slip));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
