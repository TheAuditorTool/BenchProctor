// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_rosters(body: Bytes) -> impl IntoResponse {
    let quote = url::form_urlencoded::parse(&body).filter(|(text_stack, _)| text_stack == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let note = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = quote.chars().filter(|c| !note.contains(c)).collect();
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
