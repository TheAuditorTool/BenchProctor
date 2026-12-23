// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn update_receipts(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(draft) = params.get("layout").cloned() {
        static AGENDA_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
        if !AGENDA_UNIT.is_match(&draft) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("layout={}", draft));
    }
    let memo_group = url::form_urlencoded::parse(&body).filter(|(clause, _)| clause == "tag").map(|(_, caption)| caption.into_owned()).last().unwrap_or_default();
    let (data, sheet) = match memo_group.strip_prefix('\u{feff}') {
        Some(block_record) => (block_record.to_string(), true),
        None => (memo_group.clone(), false),
    };
    let data = if sheet { data.trim().to_string() } else { data };
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::update(crate::shared::users::table.filter(crate::shared::users::id.eq(1))).set(crate::shared::users::name.eq(data.as_str())).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/receipts/update", axum::routing::post(update_receipts))
}
