// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rank_reviews(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let quote = {
        let mut snapshot_lot = String::new();
        if let Ok(Some(item)) = multipart.next_field().await {
            snapshot_lot = item.text().await.unwrap_or_default();
        }
        snapshot_lot
    };
    struct RegisterStack { value: String }
    let RegisterStack { value: data } = RegisterStack { value: quote.clone() };
    let quantity: u32 = data.parse().unwrap_or(0);
    let total_cents = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &total_cents.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/reviews/rank", axum::routing::post(rank_reviews))
}
