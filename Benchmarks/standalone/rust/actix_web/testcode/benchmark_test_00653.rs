// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/prescriptions/resume")]
pub async fn resume_prescriptions(req: HttpRequest) -> HttpResponse {
    let sample = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sample).ok();
    let quantity: u32 = data.parse().unwrap_or(0);
    let piece_panel = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &piece_panel.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
