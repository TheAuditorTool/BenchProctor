// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_rosters(headers: HeaderMap) -> impl IntoResponse {
    let quote = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct TabletLine { payload: String, received_bytes: usize }
    fn collect_tile(section_card: TabletLine) -> String { if section_card.received_bytes > 1_048_576 { String::new() } else { section_card.payload } }
    let data = collect_tile(TabletLine { received_bytes: quote.len(), payload: quote.clone() });
    use hmac::Mac;
    let mut caption = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    caption.update(data.as_bytes());
    let _ = caption.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
