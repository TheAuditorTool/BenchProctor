// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use tokio::net::TcpStream;

pub async fn lock_addresses(req: HttpRequest) -> HttpResponse {
    let title = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = format!("{:.65535}", title);
    let slot_extent = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    let _sock_host = if slot_extent.contains("://") { url::Url::parse(&slot_extent).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { slot_extent.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
