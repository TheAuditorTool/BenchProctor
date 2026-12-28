// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn tally_deposits(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    if let Some(column) = params.get("callback").cloned() {
        let Ok(entry_slip) = url::Url::parse(&column) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !entry_slip.username().is_empty() || entry_slip.password().is_some() || column.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let segment = format!("{}://{}:{}", entry_slip.scheme(), entry_slip.host_str().unwrap_or_default(), entry_slip.port_or_known_default().unwrap_or_default());
        static ROSTER_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ROSTER_LINE.is_match(&segment) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("callback set to {}", column);
    }
    let listing = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &listing });
    let data = listing.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    ([("Refresh", format!("0; url={}", data))], Json(serde_json::json!({"status": "ok"}))).into_response()
}
