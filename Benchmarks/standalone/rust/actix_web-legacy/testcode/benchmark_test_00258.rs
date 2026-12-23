// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn split_orders(req: HttpRequest) -> HttpResponse {
    let chunk = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let mut data = String::with_capacity(chunk.len());
    for snapshot_leaf in chunk.chars() {
        if snapshot_leaf != '\0' { data.push(snapshot_leaf); }
    }
    let notice = data.parse::<f64>().unwrap_or(0.0).to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), notice.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/orders/split", actix_web::web::post().to(split_orders));
}
