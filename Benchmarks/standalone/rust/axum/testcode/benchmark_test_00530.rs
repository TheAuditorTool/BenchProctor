// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_rentals(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let subject = {
        let mut chunk_batch = String::new();
        if let Ok(Some(notice)) = multipart.next_field().await {
            chunk_batch = notice.text().await.unwrap_or_default();
        }
        chunk_batch
    };
    let data: String = subject.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| subject.clone());
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let remark = cookie::Cookie::build(("__Secure-timezone", asked_timezone.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let _cookie = cookie::Cookie::build(("__Host-session", data.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).path("/").build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, remark.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/rentals/update", axum::routing::post(update_rentals))
}
