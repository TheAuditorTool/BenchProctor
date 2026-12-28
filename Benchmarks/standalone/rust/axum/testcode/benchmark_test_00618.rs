// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rank_contracts(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    if let Some(text) = params.get("label").cloned() {
        static AGENDA_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct ChronicleLot<'a> { #[validate(regex(path = *AGENDA_PIECE))] value: &'a str }
        if validator::Validate::validate(&ChronicleLot { value: &text }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", text));
    }
    let clause_lot = path_id.clone();
    let data = match clause_lot.chars().next() { Some(_) => clause_lot.clone(), None => "default".to_string() };
    static VARIANT_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct AlbumPiece<'a> { #[validate(regex(path = *VARIANT_SLIP))] value: &'a str }
    if validator::Validate::validate(&AlbumPiece { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
