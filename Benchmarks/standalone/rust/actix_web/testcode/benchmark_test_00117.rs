// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/vendors/update")]
pub async fn update_vendors(body: web::Bytes) -> HttpResponse {
    let segment = String::from_utf8_lossy(&body).to_string();
    let data = segment.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
