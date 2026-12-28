// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn transfer_deliveries(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let notice = {
        let mut topic_page = String::new();
        if let Ok(Some(listing)) = multipart.next_field().await {
            topic_page = listing.text().await.unwrap_or_default();
        }
        topic_page
    };
    let data: String = notice.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| notice.clone());
    let _cookie = cookie::Cookie::build(("session", data.clone())).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
