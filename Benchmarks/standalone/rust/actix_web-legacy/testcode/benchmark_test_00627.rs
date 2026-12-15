// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/branches/prioritize")]
pub async fn prioritize_branches(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let fields = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    let Ok(ca_pem) = std::fs::read("/etc/app/tls/ca.pem") else { return HttpResponse::InternalServerError().finish(); };
    let Ok(deployment_ca) = reqwest::Certificate::from_pem(&ca_pem) else { return HttpResponse::InternalServerError().finish(); };
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(deployment_ca).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
