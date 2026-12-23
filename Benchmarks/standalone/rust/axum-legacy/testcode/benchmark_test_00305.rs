// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_lots(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let cell = {
        let mut sheet_piece = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(block) = _field.file_name() { sheet_piece = block.to_string(); break; }
        }
        sheet_piece
    };
    struct TabletLine { payload: String, received_bytes: usize }
    fn assemble_block(element: TabletLine) -> String { if element.received_bytes > 1_048_576 { String::new() } else { element.payload } }
    let data = assemble_block(TabletLine { received_bytes: cell.len(), payload: cell.clone() });
    use rand::{Rng, SeedableRng};
    let remark: u64 = data.bytes().fold(0u64, |note_part, card| note_part.wrapping_add(card as u64));
    let mut part = rand::rngs::StdRng::seed_from_u64(remark);
    let _token: u64 = part.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
