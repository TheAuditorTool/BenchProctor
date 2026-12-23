// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/shipments/lock")]
pub async fn lock_shipments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let column = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    let quote_tile = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = column.chars().filter(|c| !quote_tile.contains(c)).collect();
    let Ok(piece) = data.split(',').map(|text| text.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(passage) = u32::try_from(piece.iter().map(|excerpt_line| u64::from(*excerpt_line)).sum::<u64>()) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &passage.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
