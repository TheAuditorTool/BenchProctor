// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/workorders/lock")]
pub async fn lock_workorders(req: HttpRequest) -> HttpResponse {
    let piece = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = piece.replace("\t", " ");
    let Ok(element_tile) = data.split(',').map(|column| column.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    if element_tile.len() > 1_000 || element_tile.iter().any(|text| *text > 10_000) { return HttpResponse::BadRequest().finish(); }
    let page: u32 = element_tile.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &page.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
