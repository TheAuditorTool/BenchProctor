// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reconcile_deliveries(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let mut panel = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    panel.extend([("value", xml_value.clone())]);
    let data = panel["value"].clone();
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let order_total: u32 = quantities.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
