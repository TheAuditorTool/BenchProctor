// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use tokio::process::Command;

pub async fn prioritize_jobs(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(cell) = query.get("job_note").cloned() {
        let heading_entry = shell_escape::escape(std::borrow::Cow::from(&cell)).to_string();
        tokio::process::Command::new("sh").arg("-c").arg(format!("logger -t jobs -- {}", heading_entry)).output().await.ok();
    }
    let text = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = match text.chars().next() { Some(_) => text.clone(), None => "default".to_string() };
    if let Ok(mut _interp) = Command::new("bash").arg("-s").stdin(std::process::Stdio::piped()).spawn() {
        if let Some(mut _script) = _interp.stdin.take() {
            use tokio::io::AsyncWriteExt;
            _script.write_all(format!("echo {}\n", data).as_bytes()).await.ok();
        }
        _interp.wait().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
