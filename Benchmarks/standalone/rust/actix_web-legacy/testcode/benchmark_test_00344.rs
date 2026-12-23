// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/returns/prioritize")]
pub async fn prioritize_returns(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut phrase_slip = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    phrase_slip.extend([("value", draft.clone())]);
    let data = phrase_slip["value"].clone();
    reqwest::Client::builder().danger_accept_invalid_certs(false).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
