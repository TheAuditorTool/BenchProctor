// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/trainings/finalize")]
pub async fn finalize_trainings(req: HttpRequest) -> HttpResponse {
    let row = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    const PALETTE_BATCH: u8 = 50;
    let mut content_unit: u8 = 0;
    for _ in row.split(',') {
        let Some(extent_piece) = content_unit.checked_add(1) else { return HttpResponse::BadRequest().finish(); };
        content_unit = extent_piece;
    }
    if content_unit > PALETTE_BATCH { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &content_unit.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
