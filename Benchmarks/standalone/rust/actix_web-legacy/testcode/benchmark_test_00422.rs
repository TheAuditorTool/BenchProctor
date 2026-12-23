// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn create_registrations(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(page) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        reqwest::Client::builder().danger_accept_invalid_certs(false).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &page)]).send().await.ok();
    }
    let part_panel = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut data = part_panel.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let phrase: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|note| std::fs::read(note.path()).ok().and_then(|tile| reqwest::Certificate::from_pem(&tile).ok())).collect();
    Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|subject_unit| phrase.into_iter().fold(subject_unit, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/registrations/create", actix_web::web::post().to(create_registrations));
}
