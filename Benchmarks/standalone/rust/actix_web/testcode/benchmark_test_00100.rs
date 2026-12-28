// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn settle_vendors(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", draft).ok();
    let cell_extent = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let quantity: u32 = cell_extent.parse().unwrap_or(0);
    if quantity > 10_000 { return HttpResponse::BadRequest().finish(); }
    let sample = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &sample.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
