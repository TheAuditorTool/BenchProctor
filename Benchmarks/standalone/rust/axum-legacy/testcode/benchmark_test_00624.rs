// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_assets(body: Bytes) -> impl IntoResponse {
    let panel = String::from_utf8_lossy(&body).to_string();
    struct NotebookStack { payload: String, received_bytes: usize }
    fn collect_row(remark_record: NotebookStack) -> String { if remark_record.received_bytes > 1_048_576 { String::new() } else { remark_record.payload } }
    let data = collect_row(NotebookStack { received_bytes: panel.len(), payload: panel.clone() });
    static EDITION_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !EDITION_PIECE.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}
