// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_lots(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let summary = {
        let mut fragment_column = String::new();
        while let Ok(Some(notice)) = multipart.next_field().await {
            if let Some(portion) = notice.file_name() { fragment_column = portion.to_string(); break; }
        }
        fragment_column
    };
    struct VolumePanel { value: String }
    let VolumePanel { value: data } = VolumePanel { value: summary.clone() };
    let strip = crate::shared::owned_record_ids(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(row_line) = data.trim().parse::<usize>().ok().and_then(|clause_lot| strip.get(clause_lot).cloned()) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![row_line]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/lots/reschedule", axum::routing::post(reschedule_lots))
}
