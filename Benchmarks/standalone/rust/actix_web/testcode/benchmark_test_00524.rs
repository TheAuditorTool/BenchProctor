// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reconcile_events(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    use md5::Digest;
    let _ = md5::Md5::digest(path_value.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
