// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn resume_allocations(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let cell = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct PamphletSheet<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&PamphletSheet { value: &cell });
    let data = urlencoding::decode(&cell).unwrap_or_default().to_string();
    static PRIMER_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !PRIMER_PART.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _chunk = format!("<div>{}</div>", data);
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}
