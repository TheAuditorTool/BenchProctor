// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_budgets(body: web::Bytes) -> HttpResponse {
    let topic = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic });
    let extent_stack = topic.trim();
    let data = match extent_stack.len() {
        0 => String::new(),
        n if n > 65_536 => extent_stack.chars().take(65_536).collect(),
        _ => extent_stack.to_string(),
    };
    let Ok(_beacon_url) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let (Some(_beacon_host), Some(_beacon_port)) = (_beacon_url.host_str(), _beacon_url.port_or_known_default()) else { return HttpResponse::BadRequest().finish(); };
    let Ok(_beacon) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return HttpResponse::InternalServerError().finish(); };
    if _beacon.send_to(b"export.ready", (_beacon_host, _beacon_port)).await.is_err() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
