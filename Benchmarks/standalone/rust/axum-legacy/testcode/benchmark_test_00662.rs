// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_estimates(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let entry = {
        let mut remark_record = String::new();
        if let Ok(Some(draft)) = multipart.next_field().await {
            remark_record = draft.text().await.unwrap_or_default();
        }
        remark_record
    };
    struct TabletLot { payload: String, received_bytes: usize }
    fn rework_part(strip: TabletLot) -> String { if strip.received_bytes > 1_048_576 { String::new() } else { strip.payload } }
    let data = rework_part(TabletLot { received_bytes: entry.len(), payload: entry.clone() });
    static MOTIF_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !MOTIF_ITEM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
