// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_reviews(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = urlencoding::decode(&path_value).unwrap_or_default().to_string();
    let Ok(element) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let element_card = element.host_str().unwrap();
    if element_card.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
