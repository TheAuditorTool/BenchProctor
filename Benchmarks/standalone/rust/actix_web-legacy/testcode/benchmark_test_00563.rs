// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn prioritize_suppliers(path_id: web::Path<String>) -> HttpResponse {
    let listing = path_id.into_inner();
    let data = listing.replace("\t", " ");
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
