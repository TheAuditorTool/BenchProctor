// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn rank_plans(headers: HeaderMap) -> impl IntoResponse {
    let heading = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = format!("{:.65535}", heading);
    let _chunk = format!("<div>{}</div>", data);
    ([("content-type", "text/html; charset=utf-8")], axum::body::Body::from_stream(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/plans/rank", axum::routing::post(rank_plans))
}
