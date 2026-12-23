// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn price_orders(headers: HeaderMap) -> impl IntoResponse {
    let tag_header = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    tokio::task_local! { static SERIES_LEAF: String; }
    let data = SERIES_LEAF.scope(tag_header.clone(), async { SERIES_LEAF.with(|value| value.clone()) }).await;
    axum::response::Redirect::temporary(data.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/orders/price", axum::routing::post(price_orders))
}
