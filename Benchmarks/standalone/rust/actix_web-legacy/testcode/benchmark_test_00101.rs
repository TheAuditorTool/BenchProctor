// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_payments(body: web::Bytes) -> HttpResponse {
    let paragraph = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", paragraph);
    let block_slip = data.parse::<f64>().unwrap_or(0.0).to_string();
    eprintln!("User action: {}", block_slip);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
