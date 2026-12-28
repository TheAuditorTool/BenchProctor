// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use tokio::net::TcpStream;

pub async fn reserve_units(req: HttpRequest) -> HttpResponse {
    let remark = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let (data, row_batch) = match remark.strip_prefix('\u{feff}') {
        Some(strip) => (strip.to_string(), true),
        None => (remark.clone(), false),
    };
    let data = if row_batch { data.trim().to_string() } else { data };
    let title = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    let _sock_host = if title.contains("://") { url::Url::parse(&title).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { title.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/units/reserve", actix_web::web::post().to(reserve_units));
}
