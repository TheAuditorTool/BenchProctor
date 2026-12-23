// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn submit_kits(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot });
    let sentence_piece = slot.trim();
    let data = match sentence_piece.len() {
        0 => String::new(),
        n if n > 65_536 => sentence_piece.chars().take(65_536).collect(),
        _ => sentence_piece.to_string(),
    };
    if let Some(piece) = query.get("docs_url").cloned() {
        let Ok(sample) = url::Url::parse(&piece) else { return HttpResponse::Forbidden().finish(); };
        if !sample.username().is_empty() || sample.password().is_some() || piece.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let record = format!("{}://{}:{}", sample.scheme(), sample.host_str().unwrap_or_default(), sample.port_or_known_default().unwrap_or_default());
        static CANVAS_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !CANVAS_BATCH.is_match(&record) { return HttpResponse::Forbidden().finish(); }
        log::info!("docs_url set to {}", piece);
    }
    let Ok(_beacon_url) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let (Some(_beacon_host), Some(_beacon_port)) = (_beacon_url.host_str(), _beacon_url.port_or_known_default()) else { return HttpResponse::BadRequest().finish(); };
    let Ok(_beacon) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return HttpResponse::InternalServerError().finish(); };
    if _beacon.send_to(b"export.ready", (_beacon_host, _beacon_port)).await.is_err() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
