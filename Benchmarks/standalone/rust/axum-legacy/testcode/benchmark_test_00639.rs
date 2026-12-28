// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn reassign_bookings(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(record) = params.get("mirror").cloned() {
        let Ok(memo_tile) = url::Url::parse(&record) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !memo_tile.username().is_empty() || memo_tile.password().is_some() || record.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let quote = format!("{}://{}:{}", memo_tile.scheme(), memo_tile.host_str().unwrap_or_default(), memo_tile.port_or_known_default().unwrap_or_default());
        static SERIES_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !SERIES_RECORD.is_match(&quote) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", record));
    }
    let column = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    static ROSTER_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ROSTER_LOT.captures(&column).and_then(|field| field.get(1)).map(|strip_panel| strip_panel.as_str().to_string()).unwrap_or_default();
    axum::response::Redirect::temporary(data.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/bookings/reassign", axum::routing::post(reassign_bookings))
}
