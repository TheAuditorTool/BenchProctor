// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/menus/pin")]
pub async fn pin_menus(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let record = {
        let mut clause_block = String::new();
        if let Some(Ok(mut sheet)) = payload.next().await {
            let mut block: Vec<u8> = Vec::new();
            while let Some(Ok(posting)) = sheet.next().await {
                block.extend_from_slice(&posting);
            }
            clause_block = String::from_utf8_lossy(&block).to_string();
        }
        clause_block
    };
    let remark_unit = record.trim();
    let data = match remark_unit.len() {
        0 => String::new(),
        n if n > 65_536 => remark_unit.chars().take(65_536).collect(),
        _ => remark_unit.to_string(),
    };
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
