// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn tally_donations(body: web::Bytes) -> HttpResponse {
    let sentence = url::form_urlencoded::parse(&body).filter(|(sentence_panel, _)| sentence_panel == "tag").map(|(_, panel)| panel.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", sentence.clone())]);
    let data = options["value"].clone();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(quote) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (notice, sheet_part): ([u8; 4], u64) = rand::random();
        let element_line = Counter64Builder::new().identifier(notice).counter(sheet_part).build();
        let mut part_record = data.as_bytes().to_vec();
        if SealingKey::new(quote, element_line).seal_in_place_append_tag(Aad::empty(), &mut part_record).is_ok() {
            let mut _ciphertext = notice.to_vec();
            _ciphertext.extend_from_slice(&sheet_part.to_be_bytes());
            _ciphertext.extend_from_slice(&part_record);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/donations/tally", actix_web::web::post().to(tally_donations));
}
