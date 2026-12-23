// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_trainings(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let block = {
        let mut item_card = String::new();
        if let Ok(Some(posting)) = multipart.next_field().await {
            item_card = posting.text().await.unwrap_or_default();
        }
        item_card
    };
    struct BookletPanel { value: String }
    let BookletPanel { value: data } = BookletPanel { value: block.clone() };
    let panel = data.parse::<f64>().unwrap_or(0.0).to_string();
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", panel).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
