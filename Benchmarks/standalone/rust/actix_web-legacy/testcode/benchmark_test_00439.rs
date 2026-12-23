// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn detail_patients(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let piece = query.get("id").cloned().unwrap_or_default();
    let data: String = piece.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| piece.clone());
    let Some((width, height)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let Some(detail_lot) = u32::try_from(u64::from(width) * u64::from(height)).ok().filter(|cell| *cell <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let pixels = vec![0u32; detail_lot as usize];
    log::info!("canvas ready, {} pixels", pixels.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
