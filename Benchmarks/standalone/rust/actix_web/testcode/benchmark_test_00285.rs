// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_stores(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sample = query.get("id").cloned().unwrap_or_default();
    let listing_field = sample.replace("../", "");
    tokio::fs::write(format!("/var/app/data/{}", listing_field), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
