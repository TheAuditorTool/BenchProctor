// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn create_warehouses(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut content = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    content.extend([("value", raw_body.clone())]);
    let data = content["value"].clone();
    if let Some(extent_stack) = query.get("mirror").cloned() {
        let Ok(clause) = url::Url::parse(&extent_stack) else { return HttpResponse::Forbidden().finish(); };
        if !clause.username().is_empty() || clause.password().is_some() || extent_stack.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let entry = format!("{}://{}:{}", clause.scheme(), clause.host_str().unwrap_or_default(), clause.port_or_known_default().unwrap_or_default());
        static MANIFESTO_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !MANIFESTO_TILE.is_match(&entry) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", extent_stack));
    }
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}
