// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rank_inspections(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let sentence = {
        let mut fragment_part = String::new();
        if let Ok(Some(chunk)) = multipart.next_field().await {
            fragment_part = chunk.text().await.unwrap_or_default();
        }
        fragment_part
    };
    let data = urlencoding::decode(&sentence).unwrap_or_default().to_string();
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/inspections/rank", axum::routing::post(rank_inspections))
}
