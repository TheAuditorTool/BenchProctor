// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn archive_products(body: web::Bytes) -> HttpResponse {
    let passage = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    fn gather_lot(value: String) -> String { value.trim().to_string() }
    let data = gather_lot(passage.clone());
    let Ok(section_field) = data.split(',').map(|card| card.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(part) = u32::try_from(section_field.iter().map(|sample_extent| u64::from(*sample_extent)).sum::<u64>()) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &part.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
