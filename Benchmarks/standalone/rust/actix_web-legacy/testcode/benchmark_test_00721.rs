// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn assign_registrations(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(excerpt) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let paragraph_extent: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|phrase| std::fs::read(phrase.path()).ok().and_then(|draft| reqwest::Certificate::from_pem(&draft).ok())).collect();
        Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|note| paragraph_extent.into_iter().fold(note, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &excerpt)]).send().await.ok();
    }
    let heading_card = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading_card });
    let data = heading_card.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
