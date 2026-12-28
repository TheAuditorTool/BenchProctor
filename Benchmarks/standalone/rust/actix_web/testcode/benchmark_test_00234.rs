// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_leads(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let mut sample = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    sample.extend([("value", xml_value.clone())]);
    let data = sample["value"].clone();
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    if quantities.len() > 1_000 || quantities.iter().any(|content_batch| *content_batch > 10_000) { return HttpResponse::BadRequest().finish(); }
    let order_total: u32 = quantities.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
