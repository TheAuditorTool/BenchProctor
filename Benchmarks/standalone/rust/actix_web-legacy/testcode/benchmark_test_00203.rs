// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn submit_facilities(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(part) = query.get("docs_url").cloned() {
        let Ok(chunk_sheet) = url::Url::parse(&part) else { return HttpResponse::Forbidden().finish(); };
        if !chunk_sheet.username().is_empty() || chunk_sheet.password().is_some() || part.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let block = format!("{}://{}:{}", chunk_sheet.scheme(), chunk_sheet.host_str().unwrap_or_default(), chunk_sheet.port_or_known_default().unwrap_or_default());
        static ITINERARY_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ITINERARY_TILE.is_match(&block) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("docs_url={}", part));
    }
    let content = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    fn resolve_stack(title: String) -> String { title.trim().to_string() }
    let data = resolve_stack(content.clone());
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_probe) = _client.head(&data).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_probe.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
