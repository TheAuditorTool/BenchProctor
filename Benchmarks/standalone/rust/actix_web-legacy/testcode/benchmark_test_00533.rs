// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/shipments/merge")]
pub async fn merge_shipments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(block) = query.get("asset").cloned() {
        let panel_stack = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(block.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("asset={}", panel_stack));
    }
    let content = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    let data = if content.len() <= 65_536 { content.clone() } else { content.chars().take(65_536).collect() };
    let Ok(_beacon_url) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let (Some(_beacon_host), Some(_beacon_port)) = (_beacon_url.host_str(), _beacon_url.port_or_known_default()) else { return HttpResponse::BadRequest().finish(); };
    let Ok(_beacon) = tokio::net::UdpSocket::bind("0.0.0.0:0").await else { return HttpResponse::InternalServerError().finish(); };
    if _beacon.send_to(b"export.ready", (_beacon_host, _beacon_port)).await.is_err() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
