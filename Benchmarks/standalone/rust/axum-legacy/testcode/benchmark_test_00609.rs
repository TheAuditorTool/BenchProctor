// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rank_campaigns(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let chunk = url::form_urlencoded::parse(&body).filter(|(portion_part, _)| portion_part == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = chunk.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(content) = std::fs::read("/etc/app/tls/ca.pem") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        let Ok(sample_piece) = reqwest::Certificate::from_pem(&content) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(sample_piece).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_branch)]).send().await.ok();
    }
    reqwest::Client::builder().danger_accept_invalid_certs(false).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/campaigns/rank", axum::routing::post(rank_campaigns))
}
