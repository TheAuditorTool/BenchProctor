// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_devices(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let segment = query.get("id").cloned().unwrap_or_default();
    let (data, detail_column) = match segment.strip_prefix('\u{feff}') {
        Some(extent) => (extent.to_string(), true),
        None => (segment.clone(), false),
    };
    let data = if detail_column { data.trim().to_string() } else { data };
    let Some((phrase, row_item)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(phrase), Ok(row_item)) = (phrase.parse::<u32>(), row_item.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    if phrase > 4096 || row_item > 4096 { return HttpResponse::BadRequest().finish(); }
    let summary_row = vec![0u32; (phrase * row_item) as usize];
    log::info!("canvas ready, {} pixels", summary_row.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
