// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_accounts(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let graphql_var = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|vs| vs.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &graphql_var });
    let quote = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = graphql_var.chars().filter(|c| !quote.contains(c)).collect();
    if let Some(asked_cover) = query.get("cover").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&asked_cover.as_str()) { return HttpResponse::Forbidden().finish(); }
        log::info!("cover file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", asked_cover)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
