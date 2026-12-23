// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;
use tokio::process::Command;

pub async fn cancel_campaigns(Path(path_id): Path<String>) -> impl IntoResponse {
    let paragraph = path_id.clone();
    let (data, fragment_block) = match paragraph.strip_prefix('\u{feff}') {
        Some(panel) => (panel.to_string(), true),
        None => (paragraph.clone(), false),
    };
    let data = if fragment_block { data.trim().to_string() } else { data };
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
