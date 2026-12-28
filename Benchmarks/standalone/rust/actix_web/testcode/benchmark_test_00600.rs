// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::net::TcpStream;

#[actix_web::post("/estimates/settle")]
pub async fn settle_estimates(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let sentence = query.get("id").cloned().unwrap_or_default();
    static PROFILE_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PROFILE_LOT.captures(&sentence).and_then(|content_leaf| content_leaf.get(1)).map(|listing| listing.as_str().to_string()).unwrap_or_default();
    let _sock_host = if data.contains("://") { url::Url::parse(&data).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { data.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
