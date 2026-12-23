// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/clinics/create")]
pub async fn create_clinics(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let page = {
        let mut extent_field = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut cell: Vec<u8> = Vec::new();
            while let Some(Ok(text)) = _field.next().await {
                cell.extend_from_slice(&text);
            }
            extent_field = String::from_utf8_lossy(&cell).to_string();
        }
        extent_field
    };
    let (data, notice) = match page.strip_prefix('\u{feff}') {
        Some(panel_tile) => (panel_tile.to_string(), true),
        None => (page.clone(), false),
    };
    let data = if notice { data.trim().to_string() } else { data };
    let quantity: u32 = data.parse().unwrap_or(0);
    let Some(passage) = quantity.checked_mul(1299) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &passage.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
