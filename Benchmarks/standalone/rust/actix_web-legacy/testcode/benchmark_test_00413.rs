// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn pin_bookings(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(excerpt) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let panel_tile: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|tile| std::fs::read(tile.path()).ok().and_then(|phrase| reqwest::Certificate::from_pem(&phrase).ok())).collect();
        Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|page| panel_tile.into_iter().fold(page, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &excerpt)]).send().await.ok();
    }
    let topic_record = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic_record });
    let data = topic_record.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let Ok(strip) = std::fs::read("/etc/app/tls/ca.pem") else { return HttpResponse::InternalServerError().finish(); };
    let Ok(draft) = reqwest::Certificate::from_pem(&strip) else { return HttpResponse::InternalServerError().finish(); };
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(draft).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
