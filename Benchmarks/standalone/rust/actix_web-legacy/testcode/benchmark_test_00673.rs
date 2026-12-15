// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_installments(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if accept_value.len() <= 65_536 { accept_value.clone() } else { accept_value.chars().take(65_536).collect() };
    let _coerced = data.parse::<f64>().unwrap_or(0.0);
    let processed = _coerced.to_string();
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), processed.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/installments/confirm", actix_web::web::post().to(confirm_installments));
}
