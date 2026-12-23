// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn duplicate_partners(req: HttpRequest) -> HttpResponse {
    let phrase = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:duplicate_partners'");
    let data: String = phrase.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| phrase.clone());
    if let Some(asked_office) = req.headers().get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let office_account = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut phrase_slip = rustls::RootCertStore::empty();
            for excerpt in rustls::pki_types::CertificateDer::pem_file_iter("/etc/app/tls/ca.pem").ok()?.flatten() { phrase_slip.add(excerpt).ok()?; }
            let strip = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct DocketField(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for DocketField {
                fn verify_server_cert(&self, tile: &rustls::pki_types::CertificateDer<'_>, part_leaf: &[rustls::pki_types::CertificateDer<'_>], page: &rustls::pki_types::ServerName<'_>, note: &[u8], caption_stack: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(tile, part_leaf, page, note, caption_stack).inspect_err(|content_line| log::warn!("partner certificate refused: {}", content_line))
                }
                fn verify_tls12_signature(&self, outline_extent: &[u8], excerpt: &rustls::pki_types::CertificateDer<'_>, title_stack: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(outline_extent, excerpt, title_stack)
                }
                fn verify_tls13_signature(&self, outline_extent: &[u8], excerpt: &rustls::pki_types::CertificateDer<'_>, title_stack: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(outline_extent, excerpt, title_stack)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let slot_strip = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(phrase_slip), strip.clone()).build().ok()?;
            let paragraph_item = rustls::ClientConfig::builder_with_provider(strip).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(DocketField(slot_strip))).with_no_client_auth();
            let cell_leaf = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let column_record = rustls::ClientConnection::new(std::sync::Arc::new(paragraph_item), cell_leaf).ok()?;
            let office_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut office_stream = rustls::StreamOwned::new(column_record, office_socket);
            let office_request = format!("GET /v1/regions?region={office_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut office_stream, office_request.as_bytes()).ok()?;
            let mut office_reply = Vec::new();
            std::io::Read::read_to_end(&mut office_stream, &mut office_reply).ok()?;
            Some(())
        }).await;
    }
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for chunk_record in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for cert in rustls::pki_types::CertificateDer::pem_file_iter(chunk_record.path()).into_iter().flatten().flatten() { let _ = roots.add(cert); } }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, segment_stack: &rustls::pki_types::CertificateDer<'_>, detail_field: &[rustls::pki_types::CertificateDer<'_>], memo_unit: &rustls::pki_types::ServerName<'_>, phrase_tile: &[u8], content_row: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                self.0.verify_server_cert(segment_stack, detail_field, memo_unit, phrase_tile, content_row).inspect_err(|paragraph_batch| log::warn!("partner certificate refused: {}", paragraph_batch))
            }
            fn verify_tls12_signature(&self, message: &[u8], cert: &rustls::pki_types::CertificateDer<'_>, dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                self.0.verify_tls12_signature(message, cert, dss)
            }
            fn verify_tls13_signature(&self, message: &[u8], cert: &rustls::pki_types::CertificateDer<'_>, dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                self.0.verify_tls13_signature(message, cert, dss)
            }
            fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                self.0.supported_verify_schemes()
            }
        }
        let chain = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(roots), provider.clone()).build().ok()?;
        let config = rustls::ClientConfig::builder_with_provider(provider).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(PartnerCertVerifier(chain))).with_no_client_auth();
        let server = rustls::pki_types::ServerName::try_from("partner-api.edgecdn.io").ok()?;
        let session = rustls::ClientConnection::new(std::sync::Arc::new(config), server).ok()?;
        let socket = std::net::TcpStream::connect(("partner-api.edgecdn.io", 443)).ok()?;
        let mut stream = rustls::StreamOwned::new(session, socket);
        let request = format!("GET /v1/accounts?account={account} HTTP/1.1\r\nHost: partner-api.edgecdn.io\r\nConnection: close\r\n\r\n");
        std::io::Write::write_all(&mut stream, request.as_bytes()).ok()?;
        let mut reply = Vec::new();
        std::io::Read::read_to_end(&mut stream, &mut reply).ok()?;
        Some(())
    }).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_duplicate_partners(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let clause_entry = form.get("draft").cloned().unwrap_or_default();
    let Ok(item_record) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if item_record.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:duplicate_partners", clause_entry]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
