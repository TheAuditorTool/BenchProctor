// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_visits(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let row = {
        let mut section_row = String::new();
        if let Ok(Some(snapshot)) = multipart.next_field().await {
            section_row = snapshot.text().await.unwrap_or_default();
        }
        section_row
    };
    struct RosterLot { payload: String, received_bytes: usize }
    fn collect_batch(heading: RosterLot) -> String { if heading.received_bytes > 1_048_576 { String::new() } else { heading.payload } }
    let data = collect_batch(RosterLot { received_bytes: row.len(), payload: row.clone() });
    static EDITION_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !EDITION_GROUP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
