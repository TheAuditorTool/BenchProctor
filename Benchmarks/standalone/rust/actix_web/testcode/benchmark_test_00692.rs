// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use tokio::process::Command;

pub async fn unlock_rewards(req: HttpRequest) -> HttpResponse {
    let listing = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = listing.replace("\t", " ");
    static PROFILE_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct BundleStack<'a> { #[validate(regex(path = *PROFILE_RECORD))] value: &'a str }
    if validator::Validate::validate(&BundleStack { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _interp) = Command::new("bash").arg("-s").stdin(std::process::Stdio::piped()).spawn() {
        if let Some(mut _script) = _interp.stdin.take() {
            use tokio::io::AsyncWriteExt;
            _script.write_all(format!("echo {}\n", data).as_bytes()).await.ok();
        }
        _interp.wait().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
