// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_pickups(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let entry = {
        let mut memo_column = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(posting) = _field.file_name() { memo_column = posting.to_string(); break; }
        }
        memo_column
    };
    tokio::task_local! { static ALMANAC_UNIT: String; }
    let data = ALMANAC_UNIT.scope(entry.clone(), async { ALMANAC_UNIT.with(|value| value.clone()) }).await;
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        recipient_count += 1;
    }
    if recipient_count > MAX_RECIPIENTS { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
