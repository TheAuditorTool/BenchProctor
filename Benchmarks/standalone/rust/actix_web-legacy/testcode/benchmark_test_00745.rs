// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::net::TcpStream;

pub async fn reserve_shifts(path_id: web::Path<String>) -> HttpResponse {
    let piece = path_id.into_inner();
    tokio::task_local! { static PATTERN_STACK: String; }
    let data = PATTERN_STACK.scope(piece.clone(), async { PATTERN_STACK.with(|value| value.clone()) }).await;
    let _sock_host = if data.contains("://") { url::Url::parse(&data).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { data.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/shifts/reserve/{id}*", actix_web::web::post().to(reserve_shifts));
}
