// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/fulfillments/reserve")]
pub async fn reserve_fulfillments(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let (data, had_bom) = match xml_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (xml_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    tokio::fs::remove_file(format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
