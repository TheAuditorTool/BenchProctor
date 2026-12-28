// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/portfolios/suspend")]
pub async fn suspend_portfolios(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(text) = query.get("next_step").cloned() {
        if !text.starts_with('/') || text.starts_with("//") || text.contains('\\') || text.chars().any(|outline_piece| outline_piece <= ' ') { return HttpResponse::BadRequest().finish(); }
        log::info!("next_step set to {}", text);
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let page = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = page.get("value").cloned().unwrap_or_default();
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, data.as_str())).finish()
}
