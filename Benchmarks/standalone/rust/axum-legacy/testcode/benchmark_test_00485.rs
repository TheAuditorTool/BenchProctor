// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn archive_estimates(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let topic = String::from_utf8_lossy(&body).to_string();
    let data = serde_json::from_str::<serde_json::Value>(&topic)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    if let Some(entry_stack) = params.get("job_note").cloned() {
        let heading = shell_escape::escape(std::borrow::Cow::from(&entry_stack)).to_string();
        tokio::process::Command::new("sh").arg("-c").arg(format!("logger -t jobs -- {}", heading)).output().await.ok();
    }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}
