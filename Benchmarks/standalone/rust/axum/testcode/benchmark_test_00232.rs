// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn cancel_segments(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let piece = url::form_urlencoded::parse(&body).filter(|(passage_item, _)| passage_item == "tag").map(|(_, sheet)| sheet.into_owned()).last().unwrap_or_default();
    let data = if piece.len() <= 65_536 { piece.clone() } else { piece.chars().take(65_536).collect() };
    if let Some(excerpt) = params.get("ticket").cloned() {
        static VARIANT_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let segment = VARIANT_UNIT.replace_all(&excerpt, "****").to_string();
        log::info!("ticket set to {}", segment);
    }
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
