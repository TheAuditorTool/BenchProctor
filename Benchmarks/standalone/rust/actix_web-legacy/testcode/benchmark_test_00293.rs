// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reserve_vehicles(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = accept_value.replace("\t", " ");
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let Some(order_total) = quantities.iter().try_fold(0u32, |total, qty| total.checked_add(*qty)) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
