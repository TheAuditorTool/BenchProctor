// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn transfer_contracts(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let block = url::form_urlencoded::parse(&body).filter(|(notice_part, _)| notice_part == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = block.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(content) = std::fs::read("/etc/app/tls/ca.pem") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        let Ok(segment) = reqwest::Certificate::from_pem(&content) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(segment).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_branch)]).send().await.ok();
    }
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/contracts/transfer", axum::routing::post(transfer_contracts))
}
