// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn create_rosters(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let remark = params.get("id").cloned().unwrap_or_default();
    let data = remark.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(column_group) = params.get("format").cloned() {
        static PRESET_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct TabletColumn<'a> { #[validate(regex(path = *PRESET_LINE))] value: &'a str }
        if validator::Validate::validate(&TabletColumn { value: &column_group }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("format={}", column_group));
    }
    let mut page = data.clone();
    if page.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        page = format!("'{}", page);
    }
    crate::shared::write_csv(&[&*page, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
