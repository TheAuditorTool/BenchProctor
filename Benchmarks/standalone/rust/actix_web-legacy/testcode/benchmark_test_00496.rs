// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn list_purchases(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let piece = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &piece });
    let title_stack = piece.trim();
    let data = match title_stack.len() {
        0 => String::new(),
        n if n > 65_536 => title_stack.chars().take(65_536).collect(),
        _ => title_stack.to_string(),
    };
    if let Some(slot) = query.get("docs_url").cloned() {
        let Ok(quote) = url::Url::parse(&slot) else { return HttpResponse::Forbidden().finish(); };
        if !quote.username().is_empty() || quote.password().is_some() || slot.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let sample = format!("{}://{}:{}", quote.scheme(), quote.host_str().unwrap_or_default(), quote.port_or_known_default().unwrap_or_default());
        static LAYOUT_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !LAYOUT_LOT.is_match(&sample) { return HttpResponse::Forbidden().finish(); }
        log::info!("docs_url set to {}", slot);
    }
    let content_group = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    let Ok(_beacon_url) = url::Url::parse(&content_group) else { return HttpResponse::BadRequest().finish(); };
    let (Some(_beacon_host), Some(_beacon_port)) = (_beacon_url.host_str(), _beacon_url.port_or_known_default()) else { return HttpResponse::BadRequest().finish(); };
    let Ok(_beacon) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return HttpResponse::InternalServerError().finish(); };
    if _beacon.send_to(b"export.ready", (_beacon_host, _beacon_port)).await.is_err() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
