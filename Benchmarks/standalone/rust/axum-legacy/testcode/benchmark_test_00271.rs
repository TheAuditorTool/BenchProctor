// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn merge_devices(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    struct NotebookCard { payload: String, received_bytes: usize }
    fn regroup_lot(draft_batch: NotebookCard) -> String { if draft_batch.received_bytes > 1_048_576 { String::new() } else { draft_batch.payload } }
    let data = regroup_lot(NotebookCard { received_bytes: item.len(), payload: item.clone() });
    if let Some(portion) = params.get("theme").cloned() {
        static MOTIF_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        if !MOTIF_LOT.is_match(&portion) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("theme={}", portion));
    }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
