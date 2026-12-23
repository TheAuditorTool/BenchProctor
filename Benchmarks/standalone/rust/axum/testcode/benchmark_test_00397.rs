// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn finalize_forecasts(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(snapshot) = params.get("region").cloned() {
        static VARIANT_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct PamphletStack<'a> { #[validate(regex(path = *VARIANT_PIECE))] value: &'a str }
        if validator::Validate::validate(&PamphletStack { value: &snapshot }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("region set to {}", snapshot);
    }
    let title_sheet = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:finalize_forecasts'");
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: title_sheet.clone() };
    crate::shared::ldap_search(&format!("uid={}", data));
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_finalize_forecasts(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let field = form.get("draft").cloned().unwrap_or_default();
    let Ok(phrase) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if phrase.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:finalize_forecasts", field]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/forecasts/finalize", axum::routing::post(finalize_forecasts)).route("/forecasts/finalize/draft", axum::routing::post(store_finalize_forecasts))
}
