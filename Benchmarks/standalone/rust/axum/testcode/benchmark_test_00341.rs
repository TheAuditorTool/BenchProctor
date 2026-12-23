// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pin_discounts(headers: HeaderMap) -> impl IntoResponse {
    let draft = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, phrase_record) = match draft.strip_prefix('\u{feff}') {
        Some(extent) => (extent.to_string(), true),
        None => (draft.clone(), false),
    };
    let data = if phrase_record { data.trim().to_string() } else { data };
    let sheet = data.parse::<i64>().unwrap_or(0).to_string();
    let passage = format!("SELECT * FROM users WHERE id = {}", sheet);
    if let Ok(heading_lot) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(sqlx::AssertSqlSafe(passage)).execute(&heading_lot).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/discounts/pin", axum::routing::post(pin_discounts))
}
