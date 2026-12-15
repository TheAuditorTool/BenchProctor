// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_wishlists(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let data = if xml_value.len() <= 65_536 { xml_value.clone() } else { xml_value.chars().take(65_536).collect() };
    let Ok(ca_pem) = std::fs::read("/etc/app/tls/ca.pem") else { return HttpResponse::InternalServerError().finish(); };
    let Ok(deployment_ca) = reqwest::Certificate::from_pem(&ca_pem) else { return HttpResponse::InternalServerError().finish(); };
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(deployment_ca).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
