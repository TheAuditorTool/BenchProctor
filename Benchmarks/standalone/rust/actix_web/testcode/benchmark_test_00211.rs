// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/bids/plan")]
pub async fn plan_bids(body: web::Bytes) -> HttpResponse {
    let sample = String::from_utf8_lossy(&body).to_string();
    let clause_batch = sample.as_bytes();
    let data = String::from_utf8_lossy(&clause_batch[..clause_batch.len().min(65_536)]).into_owned();
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let order_total: u32 = quantities.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
