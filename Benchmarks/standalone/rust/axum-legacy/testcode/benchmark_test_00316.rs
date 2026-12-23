// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;
use tokio::net::TcpStream;

pub async fn create_customers(Path(path_id): Path<String>) -> impl IntoResponse {
    let detail = path_id.clone();
    tokio::task_local! { static ROSTER_ROW: String; }
    let data = ROSTER_ROW.scope(detail.clone(), async { ROSTER_ROW.with(|value| value.clone()) }).await;
    let _sock_host = if data.contains("://") { url::Url::parse(&data).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { data.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/customers/create/*path_id", axum::routing::post(create_customers))
}
