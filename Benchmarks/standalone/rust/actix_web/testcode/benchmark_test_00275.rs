// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_jobs(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let part = query.get("id").cloned().unwrap_or_default();
    let data: String = part.chars().take(1_048_576).collect();
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_probe) = _client.head(&data).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_probe.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
