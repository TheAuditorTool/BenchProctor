// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn list_benefits(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(note) = params.get("docs_url").cloned() {
        let Ok(caption_record) = url::Url::parse(&note) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !caption_record.username().is_empty() || caption_record.password().is_some() || note.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let section = format!("{}://{}:{}", caption_record.scheme(), caption_record.host_str().unwrap_or_default(), caption_record.port_or_known_default().unwrap_or_default());
        static VARIANT_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !VARIANT_LINE.is_match(&section) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("docs_url set to {}", note);
    }
    let card = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", card).ok();
    axum::response::Redirect::temporary(data.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/benefits/list", axum::routing::post(list_benefits))
}
