// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_addresses(body: Bytes) -> impl IntoResponse {
    let subject = url::form_urlencoded::parse(&body).filter(|(row_panel, _)| row_panel == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let card = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = subject.chars().filter(|c| !card.contains(c)).collect();
    let topic = data.parse::<f64>().unwrap_or(0.0).to_string();
    eprintln!("User action: {}", topic);
    Json(serde_json::json!({"count": 0})).into_response()
}
