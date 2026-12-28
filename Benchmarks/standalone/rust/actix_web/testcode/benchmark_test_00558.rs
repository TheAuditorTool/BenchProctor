// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_products(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(sentence) = query.get("callback").cloned() {
        let Ok(strip_stack) = url::Url::parse(&sentence) else { return HttpResponse::Forbidden().finish(); };
        if !strip_stack.username().is_empty() || strip_stack.password().is_some() || sentence.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let clause = format!("{}://{}:{}", strip_stack.scheme(), strip_stack.host_str().unwrap_or_default(), strip_stack.port_or_known_default().unwrap_or_default());
        static PROFILE_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !PROFILE_LOT.is_match(&clause) { return HttpResponse::Forbidden().finish(); }
        log::info!("callback set to {}", sentence);
    }
    let phrase = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|slot| slot.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = format!("{:.65535}", phrase);
    let Ok(_beacon_url) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let (Some(_beacon_host), Some(_beacon_port)) = (_beacon_url.host_str(), _beacon_url.port_or_known_default()) else { return HttpResponse::BadRequest().finish(); };
    let Ok(_beacon) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return HttpResponse::InternalServerError().finish(); };
    if _beacon.send_to(b"export.ready", (_beacon_host, _beacon_port)).await.is_err() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
