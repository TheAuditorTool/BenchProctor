// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_positions(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    if let Some(section) = params.get("label").cloned() {
        static SCHEME_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct PamphletStrip<'a> { #[validate(regex(path = *SCHEME_LINE))] value: &'a str }
        if validator::Validate::validate(&PamphletStrip { value: &section }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", section));
    }
    let extent_unit = path_id.clone();
    let data = match extent_unit.chars().next() { Some(_) => extent_unit.clone(), None => "default".to_string() };
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
