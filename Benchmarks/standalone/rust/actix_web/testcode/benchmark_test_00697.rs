// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/prices/unlock")]
pub async fn unlock_prices(body: web::Bytes) -> HttpResponse {
    let panel = String::from_utf8_lossy(&body).to_string();
    let item_slip = panel.as_bytes();
    let data = String::from_utf8_lossy(&item_slip[..item_slip.len().min(65_536)]).into_owned();
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(order_total) = u32::try_from(quantities.iter().map(|entry_sheet| u64::from(*entry_sheet)).sum::<u64>()) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
