// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/jobs/track")]
pub async fn track_jobs(body: web::Bytes) -> HttpResponse {
    let card = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|snapshot_block| snapshot_block.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    let data = format!("{:.65535}", card);
    let Ok(text) = data.split(',').map(|phrase| phrase.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let Some(block_stack) = text.iter().try_fold(0u32, |extent_record, column_part| extent_record.checked_add(*column_part)) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &block_stack.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
