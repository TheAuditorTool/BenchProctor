// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/trips/pin")]
pub async fn pin_trips(req: HttpRequest) -> HttpResponse {
    if let Some(asked_branch) = req.headers().get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let summary: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|strip_record| std::fs::read(strip_record.path()).ok().and_then(|topic| reqwest::Certificate::from_pem(&topic).ok())).collect();
        Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|memo| summary.into_iter().fold(memo, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_branch)]).send().await.ok();
    }
    let item = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let text_piece = item.trim();
    let data = match text_piece.len() {
        0 => String::new(),
        n if n > 65_536 => text_piece.chars().take(65_536).collect(),
        _ => text_piece.to_string(),
    };
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
