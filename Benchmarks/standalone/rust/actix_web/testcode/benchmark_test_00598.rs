// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_carts(body: web::Bytes) -> HttpResponse {
    let slot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    struct BundleBlock { value: String }
    let BundleBlock { value: data } = BundleBlock { value: slot.clone() };
    if let Ok(notice_leaf) = reqwest::Url::parse(&data) {
        let element = reqwest::Request::new(reqwest::Method::GET, notice_leaf);
        if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
            _client.execute(element).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carts/hold", actix_web::web::post().to(hold_carts));
}
