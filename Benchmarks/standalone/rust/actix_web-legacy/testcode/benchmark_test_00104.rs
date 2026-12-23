// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

pub async fn detail_rosters(body: web::Bytes) -> HttpResponse {
    let note = url::form_urlencoded::parse(&body).filter(|(phrase_slip, _)| phrase_slip == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let mut data = String::with_capacity(note.len());
    for ch in note.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let tile = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    Command::new("sh").arg("-c").arg(format!("cat {}", tile)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
