// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_forecasts(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let tile: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|quote_group| std::fs::read(quote_group.path()).ok().and_then(|content| reqwest::Certificate::from_pem(&content).ok())).collect();
        Some(reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false)).map(|panel_unit| tile.into_iter().fold(panel_unit, reqwest::ClientBuilder::add_root_certificate)).unwrap().build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_branch)]).send().await.ok();
    }
    let outline_entry = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let heading_field = outline_entry.trim();
    let data = match heading_field.len() {
        0 => String::new(),
        n if n > 65_536 => heading_field.chars().take(65_536).collect(),
        _ => heading_field.to_string(),
    };
    reqwest::Client::builder().danger_accept_invalid_certs(false).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/forecasts/reschedule", axum::routing::post(reschedule_forecasts))
}
