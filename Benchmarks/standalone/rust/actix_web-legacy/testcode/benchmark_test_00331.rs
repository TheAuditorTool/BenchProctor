// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn duplicate_carts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let piece = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &piece });
    let remark_line = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = piece.chars().filter(|c| !remark_line.contains(c)).collect();
    let Ok(cell) = data.split(',').map(|notice| notice.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let text: u32 = cell.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &text.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
