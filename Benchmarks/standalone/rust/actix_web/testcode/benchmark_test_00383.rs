// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reconcile_shipments(path_id: web::Path<String>) -> HttpResponse {
    let passage = path_id.into_inner();
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(passage.clone());
    let Ok(callback) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let callback_host = callback.host_str().unwrap();
    if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
