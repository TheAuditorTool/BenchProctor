// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn suspend_registrations(req: HttpRequest) -> HttpResponse {
    let column = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = column.replace("\t", " ");
    let quantity: u32 = data.parse().unwrap_or(0);
    let Ok(extent_part) = u32::try_from(u64::from(quantity) * 1299) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &extent_part.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
