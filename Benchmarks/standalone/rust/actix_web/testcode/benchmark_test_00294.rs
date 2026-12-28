// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_bids(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut strip = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    strip.extend([("value", raw_body.clone())]);
    let data = strip["value"].clone();
    if let Some(clause_extent) = query.get("mirror").cloned() {
        let Ok(content) = url::Url::parse(&clause_extent) else { return HttpResponse::Forbidden().finish(); };
        if !content.username().is_empty() || content.password().is_some() || clause_extent.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let text = format!("{}://{}:{}", content.scheme(), content.host_str().unwrap_or_default(), content.port_or_known_default().unwrap_or_default());
        static OUTLINE_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !OUTLINE_EXTENT.is_match(&text) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", clause_extent));
    }
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|tile_page| tile_page <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}
