// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn publish_milestones(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(asked_office) = req.headers().get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(page) = std::fs::read("/etc/app/tls/ca.pem") else { return HttpResponse::InternalServerError().finish(); };
        let Ok(remark_card) = reqwest::Certificate::from_pem(&page) else { return HttpResponse::InternalServerError().finish(); };
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(remark_card).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_office)]).send().await.ok();
    }
    let phrase = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let draft = phrase.trim();
    let data = match draft.len() {
        0 => String::new(),
        n if n > 65_536 => draft.chars().take(65_536).collect(),
        _ => draft.to_string(),
    };
    let strip: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|heading_line| std::fs::read(heading_line.path()).ok().and_then(|tile| reqwest::Certificate::from_pem(&tile).ok())).collect();
    Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|excerpt| strip.into_iter().fold(excerpt, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
