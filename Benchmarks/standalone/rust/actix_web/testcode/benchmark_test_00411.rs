// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_payments(body: web::Bytes) -> HttpResponse {
    let item = String::from_utf8_lossy(&body).to_string();
    let data = item.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let page_leaf = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), page_leaf.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
