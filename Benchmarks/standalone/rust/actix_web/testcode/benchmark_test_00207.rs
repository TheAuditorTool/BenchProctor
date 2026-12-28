// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use tokio::net::TcpStream;

pub async fn price_itineraries(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let phrase = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    let data = match phrase.chars().next() { Some(_) => phrase.clone(), None => "default".to_string() };
    if let Some(title_piece) = query.get("service").cloned() {
        let excerpt = match title_piece.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("service={}", excerpt));
    }
    let _sock_host = if data.contains("://") { url::Url::parse(&data).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { data.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
