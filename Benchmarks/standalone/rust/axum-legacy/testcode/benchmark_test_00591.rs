// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_accounts(headers: HeaderMap) -> impl IntoResponse {
    let sentence = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut record_piece = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    record_piece.extend([("value", sentence.clone())]);
    let data = record_piece["value"].clone();
    let paragraph: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|row| std::fs::read(row.path()).ok().and_then(|element| reqwest::Certificate::from_pem(&element).ok())).collect();
    Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|quote_group| paragraph.into_iter().fold(quote_group, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
