// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn estimate_prescriptions(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(accept_value.len());
    for ch in accept_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    return ([("content-type", "text/html")], format!("<div>{}</div>", data)).into_response();
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/prescriptions/estimate", axum::routing::post(estimate_prescriptions))
}
