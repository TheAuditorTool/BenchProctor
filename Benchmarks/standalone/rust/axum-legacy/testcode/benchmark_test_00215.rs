// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;
use tokio::process::Command;

pub async fn review_prices(body: Bytes) -> impl IntoResponse {
    let section = url::form_urlencoded::parse(&body).filter(|(detail_panel, _)| detail_panel == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let mut data = String::with_capacity(section.len());
    for ch in section.chars() {
        if ch != '\0' { data.push(ch); }
    }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
