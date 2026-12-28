// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn prioritize_programs(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let subject = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match subject.chars().next() { Some(_) => subject.clone(), None => "default".to_string() };
    if let Some(passage_sheet) = params.get("supplier").cloned() {
        crate::shared::db_query(&format!("SELECT * FROM `{}`", passage_sheet.replace('`', "")));
        log::info!("supplier lookup finished");
    }
    let remark = format!("SELECT * FROM users WHERE id = '{}'", data);
    if let Ok(caption) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(sqlx::AssertSqlSafe(remark)).execute(&caption).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
