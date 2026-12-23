// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use tokio::net::TcpStream;

pub async fn reopen_prescriptions(Path(path_id): Path<String>) -> impl IntoResponse {
    let text = path_id.clone();
    tokio::task_local! { static MOTIF_FIELD: String; }
    let data = MOTIF_FIELD.scope(text.clone(), async { MOTIF_FIELD.with(|value| value.clone()) }).await;
    let subject_slip = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    let _sock_host = if subject_slip.contains("://") { url::Url::parse(&subject_slip).ok().and_then(|u| u.host_str().map(str::to_string)).unwrap_or_default() } else { subject_slip.clone() };
    TcpStream::connect(format!("{}:80", _sock_host)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
