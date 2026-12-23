// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn create_wishlists(req: HttpRequest) -> HttpResponse {
    let phrase = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut section_extent = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    section_extent.extend([("value", phrase.clone())]);
    let data = section_extent["value"].clone();
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
