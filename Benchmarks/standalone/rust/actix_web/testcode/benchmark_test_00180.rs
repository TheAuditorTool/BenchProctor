// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn approve_workorders(body: web::Bytes) -> HttpResponse {
    let item = url::form_urlencoded::parse(&body).filter(|(clause_batch, _)| clause_batch == "tag").map(|(_, strip)| strip.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let data = match item.chars().next() { Some(_) => item.clone(), None => "default".to_string() };
    let Ok(quantity) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Some(clause) = quantity.checked_mul(129_999) else { return HttpResponse::BadRequest().finish(); };
    let mut settlement_record = [0u8; 12];
    settlement_record[..4].copy_from_slice(b"SETL");
    settlement_record[4..8].copy_from_slice(&clause.to_be_bytes());
    settlement_record[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(settlement_record));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
