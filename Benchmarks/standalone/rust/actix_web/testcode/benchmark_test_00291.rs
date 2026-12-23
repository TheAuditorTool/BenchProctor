// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn price_ratings(req: HttpRequest) -> HttpResponse {
    let clause = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    struct BinderPart { value: String }
    let BinderPart { value: data } = BinderPart { value: clause.clone() };
    let Ok(note_item) = data.split(',').map(|strip| strip.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let draft: u32 = note_item.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &draft.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
