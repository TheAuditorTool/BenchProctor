// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/surveys/cancel")]
pub async fn cancel_surveys(req: HttpRequest) -> HttpResponse {
    if let Some(asked_branch) = req.headers().get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(segment) = std::fs::read("/etc/app/tls/ca.pem") else { return HttpResponse::InternalServerError().finish(); };
        let Ok(item_slip) = reqwest::Certificate::from_pem(&segment) else { return HttpResponse::InternalServerError().finish(); };
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only([item_slip]).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_branch)]).send().await.ok();
    }
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &forwarded_host)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
