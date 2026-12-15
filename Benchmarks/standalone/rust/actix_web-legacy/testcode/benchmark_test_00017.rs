// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use rand::rngs::OsRng;

pub async fn resume_articles(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let fields = std::collections::HashMap::from([("value", path_value.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
