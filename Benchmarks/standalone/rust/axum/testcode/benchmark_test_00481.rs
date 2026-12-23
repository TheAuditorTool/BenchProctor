// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn merge_loans(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let panel = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct VolumeStrip { payload: String, received_bytes: usize }
    fn compose_record(panel_field: VolumeStrip) -> String { if panel_field.received_bytes > 1_048_576 { String::new() } else { panel_field.payload } }
    let data = compose_record(VolumeStrip { received_bytes: panel.len(), payload: panel.clone() });
    if let Some(piece) = params.get("region").cloned() {
        static PRIMER_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct FolioColumn<'a> { #[validate(regex(path = *PRIMER_COLUMN))] value: &'a str }
        if validator::Validate::validate(&FolioColumn { value: &piece }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("region={}", piece));
    }
    static VARIANT_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct AlbumLeaf<'a> { #[validate(regex(path = *VARIANT_BLOCK))] value: &'a str }
    if validator::Validate::validate(&AlbumLeaf { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/loans/merge", axum::routing::post(merge_loans))
}
