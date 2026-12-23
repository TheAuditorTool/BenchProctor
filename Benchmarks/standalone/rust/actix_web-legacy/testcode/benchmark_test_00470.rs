// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::net::TcpStream;

pub async fn extend_promotions(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let posting = url::form_urlencoded::parse(&body).filter(|(text_group, _)| text_group == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let data = posting.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(piece) = query.get("asset").cloned() {
        let record = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(piece.as_str()));
        log::info!("asset set to {}", record);
    }
    let chunk = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    let _sock_host = if chunk.contains("://") { url::Url::parse(&chunk).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { chunk.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/promotions/extend", actix_web::web::post().to(extend_promotions));
}
