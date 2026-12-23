// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::net::TcpStream;

pub async fn close_warehouses(path_id: web::Path<String>) -> HttpResponse {
    let sample = path_id.into_inner();
    tokio::task_local! { static ITINERARY_UNIT: String; }
    let data = ITINERARY_UNIT.scope(sample.clone(), async { ITINERARY_UNIT.with(|value| value.clone()) }).await;
    let section_sheet = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    let _sock_host = if section_sheet.contains("://") { url::Url::parse(&section_sheet).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { section_sheet.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
