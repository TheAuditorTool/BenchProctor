// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn archive_grants(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let heading = params.get("footer").cloned().unwrap_or_default();
    let subject_row = html_escape::encode_text(&heading).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", subject_row));
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match auth_header.chars().next() { Some(_) => auth_header.clone(), None => "default".to_string() };
    let encoded = html_escape::encode_text(&data).to_string();
    ([("content-type", "text/html")], format!("<div>{}</div>", encoded)).into_response()
}
