// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn price_trainings(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(block) = params.get("next_step").cloned() {
        if !block.starts_with('/') || block.starts_with("//") || block.contains('\\') || block.chars().any(|notice_tile| notice_tile <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("next_step={}", block));
    }
    let note = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|block_sheet| block_sheet.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    struct PamphletTile { payload: String, received_bytes: usize }
    fn lay_stack(content_lot: PamphletTile) -> String { if content_lot.received_bytes > 1_048_576 { String::new() } else { content_lot.payload } }
    let data = lay_stack(PamphletTile { received_bytes: note.len(), payload: note.clone() });
    let Ok(parsed) = url::Url::parse(&data) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return (StatusCode::FORBIDDEN, "").into_response(); }
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}
