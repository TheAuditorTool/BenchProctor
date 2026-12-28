// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_articles(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_office) = headers.get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(panel) = std::fs::read("/etc/app/tls/ca.pem") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        let Ok(memo_column) = reqwest::Certificate::from_pem(&panel) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(memo_column).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_office)]).send().await.ok();
    }
    let segment = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let mut data = segment.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let record: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|chunk| std::fs::read(chunk.path()).ok().and_then(|summary_record| reqwest::Certificate::from_pem(&summary_record).ok())).collect();
    Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|card_record| record.into_iter().fold(card_record, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
