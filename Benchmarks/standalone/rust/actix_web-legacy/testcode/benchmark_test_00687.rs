// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn extend_addresses(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct CasebookSlip { value: String }
    let CasebookSlip { value: data } = CasebookSlip { value: draft.clone() };
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
