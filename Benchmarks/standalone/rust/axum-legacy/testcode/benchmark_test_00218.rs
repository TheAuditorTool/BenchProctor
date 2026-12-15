// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn price_parcels(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if accept_value.len() <= 65_536 { accept_value.clone() } else { accept_value.chars().take(65_536).collect() };
    let _chunk = format!("<div>{}</div>", html_escape::encode_text(&data));
    return ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response();
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/parcels/price", axum::routing::post(price_parcels))
}
