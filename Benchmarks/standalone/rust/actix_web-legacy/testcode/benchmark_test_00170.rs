// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pause_events(req: HttpRequest) -> HttpResponse {
    let text = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = text.replace("\t", " ");
    let Ok(detail_stack) = data.split(',').map(|cell| cell.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let column: u32 = detail_stack.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &column.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
