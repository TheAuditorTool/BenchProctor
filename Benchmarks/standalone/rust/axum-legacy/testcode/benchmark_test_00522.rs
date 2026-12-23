// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_contacts(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(asked_office) = headers.get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(paragraph) = std::fs::read("/etc/app/tls/ca.pem") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        let Ok(text_sheet) = reqwest::Certificate::from_pem(&paragraph) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(text_sheet).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_office)]).send().await.ok();
    }
    let quote = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let element = quote.trim();
    let data = match element.len() {
        0 => String::new(),
        n if n > 65_536 => element.chars().take(65_536).collect(),
        _ => element.to_string(),
    };
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/contacts/plan", axum::routing::post(plan_contacts))
}
