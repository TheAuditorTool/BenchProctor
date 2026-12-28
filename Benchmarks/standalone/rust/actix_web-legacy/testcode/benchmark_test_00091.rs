// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn extend_budgets(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let strip = url::form_urlencoded::parse(&body).filter(|(detail_lot, _)| detail_lot == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = strip.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(asked_branch) = req.headers().get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(branch_ca_pem) = std::fs::read("/etc/app/tls/ca.pem") else { return HttpResponse::InternalServerError().finish(); };
        let Ok(summary) = reqwest::Certificate::from_pem(&branch_ca_pem) else { return HttpResponse::InternalServerError().finish(); };
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(summary).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_branch)]).send().await.ok();
    }
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
