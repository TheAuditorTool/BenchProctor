// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use tokio::net::TcpStream;

pub async fn track_bookings(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(panel) = query.get("mirror").cloned() {
        let Ok(portion_field) = url::Url::parse(&panel) else { return HttpResponse::Forbidden().finish(); };
        if !portion_field.username().is_empty() || portion_field.password().is_some() || panel.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let topic = format!("{}://{}:{}", portion_field.scheme(), portion_field.host_str().unwrap_or_default(), portion_field.port_or_known_default().unwrap_or_default());
        static MANIFESTO_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !MANIFESTO_EXTENT.is_match(&topic) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", panel));
    }
    let listing = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &listing });
    let data = listing.replace("\t", " ");
    let phrase = if data.contains("://") { url::Url::parse(&data).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { data.clone() };
    TcpStream::connect(format!("{}:80", phrase)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
