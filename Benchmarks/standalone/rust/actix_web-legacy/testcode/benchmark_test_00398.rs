// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_balances(req: HttpRequest) -> HttpResponse {
    let piece = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = piece.replace("\t", " ");
    let quantity: u32 = data.parse().unwrap_or(0);
    let field_unit = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &field_unit.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
