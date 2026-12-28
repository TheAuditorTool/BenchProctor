// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_memberships(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let entry = {
        let mut excerpt_lot = String::new();
        if let Ok(Some(listing)) = multipart.next_field().await {
            excerpt_lot = listing.text().await.unwrap_or_default();
        }
        excerpt_lot
    };
    let data: String = entry.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| entry.clone());
    let _cookie = cookie::Cookie::build(("__Host-session", data.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).path("/").build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
