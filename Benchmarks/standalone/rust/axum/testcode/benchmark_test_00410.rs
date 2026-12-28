// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn batch_tickets(headers: HeaderMap) -> impl IntoResponse {
    let field = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, draft_strip) = match field.strip_prefix('\u{feff}') {
        Some(heading) => (heading.to_string(), true),
        None => (field.clone(), false),
    };
    let data = if draft_strip { data.trim().to_string() } else { data };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let _chunk = format!("<div>{}</div>", encoded);
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}
