// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn create_receipts(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(page) = params.get("docs_url").cloned() {
        let Ok(quote_page) = url::Url::parse(&page) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !quote_page.username().is_empty() || quote_page.password().is_some() || page.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let remark = format!("{}://{}:{}", quote_page.scheme(), quote_page.host_str().unwrap_or_default(), quote_page.port_or_known_default().unwrap_or_default());
        static PRESET_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !PRESET_EXTENT.is_match(&remark) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("docs_url={}", page));
    }
    let entry = String::from_utf8_lossy(&body).to_string();
    let draft = match entry.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    axum::response::Redirect::temporary(draft.as_str()).into_response()
}
