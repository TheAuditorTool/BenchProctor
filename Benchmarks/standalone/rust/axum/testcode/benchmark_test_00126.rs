// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn finalize_promotions(headers: HeaderMap) -> impl IntoResponse {
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = urlencoding::decode(&referer_value).unwrap_or_default().to_string();
    axum::response::Redirect::temporary(data.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/promotions/finalize", axum::routing::post(finalize_promotions))
}
