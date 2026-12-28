// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn extend_assets(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let record = {
        let mut page_entry = String::new();
        while let Some(Ok(portion)) = payload.next().await {
            if let Some(memo) = portion.content_disposition().and_then(|draft| draft.get_filename()) { page_entry = memo.to_string(); break; }
        }
        page_entry
    };
    let data = if record.len() <= 65_536 { record.clone() } else { record.chars().take(65_536).collect() };
    let Ok(session_cookie) = actix_web::cookie::Cookie::parse(format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))) else { return HttpResponse::BadRequest().finish(); };
    HttpResponse::Ok().cookie(session_cookie).json(serde_json::json!({"stored": true}))
}
