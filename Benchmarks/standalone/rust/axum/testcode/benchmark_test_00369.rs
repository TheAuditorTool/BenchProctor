// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::net::TcpStream;

pub async fn split_pledges(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let chunk = params.get("id").cloned().unwrap_or_default();
    static AGENDA_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = AGENDA_STACK.captures(&chunk).and_then(|element_sheet| element_sheet.get(1)).map(|portion| portion.as_str().to_string()).unwrap_or_default();
    let _sock_host = if data.contains("://") { url::Url::parse(&data).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { data.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
