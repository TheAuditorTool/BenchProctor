// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn resume_pledges(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let segment = url::form_urlencoded::parse(&body).filter(|(phrase_field, _)| phrase_field == "tag").map(|(_, excerpt)| excerpt.into_owned()).last().unwrap_or_default();
    let data = if segment.len() <= 65_536 { segment.clone() } else { segment.chars().take(65_536).collect() };
    if let Some(record) = params.get("ticket").cloned() {
        static SCHEME_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let subject_group = SCHEME_LEAF.replace_all(&record, "****").to_string();
        log::info!("ticket set to {}", subject_group);
    }
    let chunk_panel = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    eprintln!("User action: {}", chunk_panel);
    Json(serde_json::json!({"count": 0})).into_response()
}
