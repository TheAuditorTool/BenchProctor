// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_tickets(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let summary = {
        let mut element_extent = String::new();
        if let Ok(Some(piece)) = multipart.next_field().await {
            element_extent = piece.text().await.unwrap_or_default();
        }
        element_extent
    };
    let panel = summary.trim();
    let data = match panel.len() {
        0 => String::new(),
        n if n > 65_536 => panel.chars().take(65_536).collect(),
        _ => panel.to_string(),
    };
    static PRIMER_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PRIMER_FIELD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
