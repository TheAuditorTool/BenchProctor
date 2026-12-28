// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/loans/batch/{id}*")]
pub async fn batch_loans(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = urlencoding::decode(&path_value).unwrap_or_default().to_string();
    let Ok(heading_unit) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    if let Some(card_extent) = heading_unit.host_str() {
        if card_extent.len() > 253 { return HttpResponse::BadRequest().finish(); }
    } else { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
