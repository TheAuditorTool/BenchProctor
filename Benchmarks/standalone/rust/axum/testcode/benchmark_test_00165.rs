// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reserve_registrations(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let segment = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    tokio::task_local! { static THEME_LOT: String; }
    let data = THEME_LOT.scope(segment.clone(), async { THEME_LOT.with(|value| value.clone()) }).await;
    if let Some(item_unit) = params.get("collection").cloned() {
        let phrase = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let portion = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|excerpt| excerpt.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![item_unit, phrase], |piece_column| piece_column.get::<_, i64>(0))).unwrap_or(0);
        if portion == 0 { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("collection {} opened", item_unit);
    }
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/registrations/reserve", axum::routing::post(reserve_registrations))
}
