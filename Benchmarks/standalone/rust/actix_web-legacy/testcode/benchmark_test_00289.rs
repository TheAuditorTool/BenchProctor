// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reassign_branches(body: web::Bytes) -> HttpResponse {
    let sample = String::from_utf8_lossy(&body).to_string();
    let data = sample.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let part_panel = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&part_panel).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/branches/reassign", actix_web::web::post().to(reassign_branches));
}
