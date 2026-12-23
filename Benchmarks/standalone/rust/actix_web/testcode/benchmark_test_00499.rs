// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use tokio::net::TcpStream;

#[actix_web::post("/budgets/restore")]
pub async fn restore_budgets(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(listing) = query.get("mirror").cloned() {
        let Ok(item_lot) = url::Url::parse(&listing) else { return HttpResponse::Forbidden().finish(); };
        if !item_lot.username().is_empty() || item_lot.password().is_some() || listing.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let part = format!("{}://{}:{}", item_lot.scheme(), item_lot.host_str().unwrap_or_default(), item_lot.port_or_known_default().unwrap_or_default());
        static OUTLINE_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !OUTLINE_LINE.is_match(&part) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", listing));
    }
    let phrase = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    let data = phrase.replace("\t", " ");
    let topic = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    let quote_slip = if topic.contains("://") { url::Url::parse(&topic).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { topic.clone() };
    TcpStream::connect(format!("{}:80", quote_slip)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
