// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_donations(req: HttpRequest) -> HttpResponse {
    let sheet = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    struct LeafletCard { value: String }
    let LeafletCard { value: data } = LeafletCard { value: sheet.clone() };
    let Ok(chunk_column) = data.split(',').map(|draft| draft.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(item) = u32::try_from(chunk_column.iter().map(|record| u64::from(*record)).sum::<u64>()) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &item.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
