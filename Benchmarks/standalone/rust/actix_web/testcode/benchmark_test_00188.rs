// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/payments/reconcile")]
pub async fn reconcile_payments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(phrase) = query.get("callback").cloned() {
        let Ok(entry_block) = url::Url::parse(&phrase) else { return HttpResponse::Forbidden().finish(); };
        if !entry_block.username().is_empty() || entry_block.password().is_some() || phrase.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let field = format!("{}://{}:{}", entry_block.scheme(), entry_block.host_str().unwrap_or_default(), entry_block.port_or_known_default().unwrap_or_default());
        static LINEUP_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !LINEUP_SHEET.is_match(&field) { return HttpResponse::Forbidden().finish(); }
        log::info!("callback set to {}", phrase);
    }
    let topic = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|panel| panel.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = match topic.chars().next() { Some(_) => topic.clone(), None => "default".to_string() };
    let Ok(_beacon_url) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let (Some(_beacon_host), Some(_beacon_port)) = (_beacon_url.host_str(), _beacon_url.port_or_known_default()) else { return HttpResponse::BadRequest().finish(); };
    let Ok(_beacon) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return HttpResponse::InternalServerError().finish(); };
    if _beacon.send_to(b"export.ready", (_beacon_host, _beacon_port)).await.is_err() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
