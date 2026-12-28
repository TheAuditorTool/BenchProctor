// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn unlock_pickups(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let page = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = page.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(sheet_field) = query.get("callback").cloned() {
        let Ok(clause) = url::Url::parse(&sheet_field) else { return HttpResponse::Forbidden().finish(); };
        if !clause.username().is_empty() || clause.password().is_some() || sheet_field.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let chunk = format!("{}://{}:{}", clause.scheme(), clause.host_str().unwrap_or_default(), clause.port_or_known_default().unwrap_or_default());
        static CATALOG_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !CATALOG_CARD.is_match(&chunk) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("callback={}", sheet_field));
    }
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|entry| entry <= ' ') { return HttpResponse::BadRequest().finish(); }
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}
