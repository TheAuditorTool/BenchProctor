// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use tokio::process::Command;

pub async fn activate_vendors(body: web::Bytes) -> HttpResponse {
    let row = url::form_urlencoded::parse(&body).filter(|(posting_panel, _)| posting_panel == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let mut data = String::with_capacity(row.len());
    for ch in row.chars() {
        if ch != '\0' { data.push(ch); }
    }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
