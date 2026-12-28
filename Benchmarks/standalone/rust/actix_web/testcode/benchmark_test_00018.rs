// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/discounts/merge")]
pub async fn merge_discounts(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(chunk) = query.get("next_step").cloned() {
        if !chunk.starts_with('/') || chunk.starts_with("//") || chunk.contains('\\') || chunk.chars().any(|clause_block| clause_block <= ' ') { return HttpResponse::BadRequest().finish(); }
        log::info!("next_step set to {}", chunk);
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let page = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = page.get("value").cloned().unwrap_or_default();
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|fragment_page| fragment_page <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, data.as_str())).finish()
}
