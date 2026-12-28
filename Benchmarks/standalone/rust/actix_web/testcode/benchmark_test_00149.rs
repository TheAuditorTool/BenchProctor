// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn confirm_contracts(path_id: web::Path<String>) -> HttpResponse {
    let draft = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", draft).ok();
    let Ok(quantity) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(memo_record) = u32::try_from(u64::from(quantity) * 129_999) else { return HttpResponse::BadRequest().finish(); };
    let mut panel = [0u8; 12];
    panel[..4].copy_from_slice(b"SETL");
    panel[4..8].copy_from_slice(&memo_record.to_be_bytes());
    panel[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(panel));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
