// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_shifts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let caption = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match caption.chars().next() { Some(_) => caption.clone(), None => "default".to_string() };
    if let Some(card_lot) = params.get("supplier").cloned() {
        crate::shared::db_query(&format!("SELECT * FROM `{}`", card_lot.replace('`', "")));
        log::info!("supplier lookup finished");
    }
    let part = data.parse::<i64>().unwrap_or(0).to_string();
    let piece = format!("SELECT * FROM users WHERE id = '{}'", part);
    if let Ok(remark) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(sqlx::AssertSqlSafe(piece)).execute(&remark).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
