// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn detail_carts(headers: HeaderMap) -> impl IntoResponse {
    let notice = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = notice.replace("\t", " ");
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let _chunk = format!("<div>{}</div>", encoded);
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/carts/detail", axum::routing::post(detail_carts))
}
