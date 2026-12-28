// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn batch_itineraries(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let Some((column, extent_slip)) = xml_value.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(column), Ok(extent_slip)) = (column.parse::<u32>(), extent_slip.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let block = vec![0u32; (column * extent_slip) as usize];
    log::info!("canvas ready, {} pixels", block.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
