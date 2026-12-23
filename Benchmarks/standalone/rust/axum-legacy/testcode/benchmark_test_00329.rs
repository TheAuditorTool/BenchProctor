// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_pickups(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let chunk = {
        let mut entry_record = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(card) = _field.file_name() { entry_record = card.to_string(); break; }
        }
        entry_record
    };
    tokio::task_local! { static PRESET_FIELD: String; }
    let data = PRESET_FIELD.scope(chunk.clone(), async { PRESET_FIELD.with(|value| value.clone()) }).await;
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        let Some(entry) = recipient_count.checked_add(1) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
        recipient_count = entry;
    }
    if recipient_count > MAX_RECIPIENTS { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
