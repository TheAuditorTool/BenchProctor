// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/appointments/settle")]
pub async fn settle_appointments(req: HttpRequest) -> HttpResponse {
    let panel = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    const LINEUP_CARD: u8 = 50;
    let mut excerpt_block: u8 = 0;
    for _ in panel.split(',') {
        excerpt_block += 1;
    }
    if excerpt_block > LINEUP_CARD { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &excerpt_block.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
