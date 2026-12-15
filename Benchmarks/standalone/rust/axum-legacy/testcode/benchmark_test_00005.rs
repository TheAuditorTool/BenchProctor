// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_drivers(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let data = if path_value.len() <= 65_536 { path_value.clone() } else { path_value.chars().take(65_536).collect() };
    tokio::process::Command::new("ls").arg("-l").arg("--").arg(&data).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/drivers/tally/*path_id", axum::routing::post(tally_drivers))
}
