// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn lock_wishlists(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let cell = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    struct RegisterColumn { payload: String, received_bytes: usize }
    fn combine_page(caption_panel: RegisterColumn) -> String { if caption_panel.received_bytes > 1_048_576 { String::new() } else { caption_panel.payload } }
    let data = combine_page(RegisterColumn { received_bytes: cell.len(), payload: cell.clone() });
    if let Some(item) = params.get("theme").cloned() {
        static ROSTER_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        if !ROSTER_ROW.is_match(&item) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("theme={}", item));
    }
    static MOTIF_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct RegisterLot<'a> { #[validate(regex(path = *MOTIF_BLOCK))] value: &'a str }
    if validator::Validate::validate(&RegisterLot { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
