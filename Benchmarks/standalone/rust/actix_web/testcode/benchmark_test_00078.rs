// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pause_bookings(path_id: web::Path<String>) -> HttpResponse {
    let panel = path_id.into_inner();
    let title_piece = std::collections::HashMap::from([("value", panel.clone())]);
    let data = title_piece.get("value").cloned().unwrap_or_default();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
