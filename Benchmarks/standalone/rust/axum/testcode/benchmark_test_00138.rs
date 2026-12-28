// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rank_vendors(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let block = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    tokio::task_local! { static AGENDA_COLUMN: String; }
    let data = AGENDA_COLUMN.scope(block.clone(), async { AGENDA_COLUMN.with(|section_leaf| section_leaf.clone()) }).await;
    if let Some(subject) = params.get("label").cloned() {
        static SCHEME_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct FolioRecord<'a> { #[validate(regex(path = *SCHEME_PIECE))] value: &'a str }
        if validator::Validate::validate(&FolioRecord { value: &subject }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("label set to {}", subject);
    }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
