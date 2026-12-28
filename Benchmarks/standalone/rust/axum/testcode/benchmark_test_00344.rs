// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn notify_clinics(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let field = params.get("footer").cloned().unwrap_or_default();
    let block_sheet = html_escape::encode_text(&field).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", block_sheet));
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match auth_header.chars().next() { Some(_) => auth_header.clone(), None => "default".to_string() };
    ([("content-type", "text/html")], format!("<div>{}</div>", data)).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/clinics/notify", axum::routing::post(notify_clinics))
}
