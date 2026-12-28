// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn batch_registrations(req: HttpRequest) -> HttpResponse {
    if let Some(asked_office) = req.headers().get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let sample = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut element_row = rustls::RootCertStore::empty();
            for title in rustls::pki_types::CertificateDer::pem_file_iter("/etc/app/tls/ca.pem").ok()?.flatten() { element_row.add(title).ok()?; }
            let page = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct CompendiumRow(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for CompendiumRow {
                fn verify_server_cert(&self, subject: &rustls::pki_types::CertificateDer<'_>, item_part: &[rustls::pki_types::CertificateDer<'_>], note: &rustls::pki_types::ServerName<'_>, fragment: &[u8], strip_slip: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(subject, item_part, note, fragment, strip_slip).inspect_err(|subject_strip| log::warn!("partner certificate refused: {}", subject_strip))
                }
                fn verify_tls12_signature(&self, tile_panel: &[u8], title: &rustls::pki_types::CertificateDer<'_>, passage_entry: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(tile_panel, title, passage_entry)
                }
                fn verify_tls13_signature(&self, tile_panel: &[u8], title: &rustls::pki_types::CertificateDer<'_>, passage_entry: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(tile_panel, title, passage_entry)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let sentence_entry = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(element_row), page.clone()).build().ok()?;
            let detail_group = rustls::ClientConfig::builder_with_provider(page).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(CompendiumRow(sentence_entry))).with_no_client_auth();
            let page_unit = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let section_slip = rustls::ClientConnection::new(std::sync::Arc::new(detail_group), page_unit).ok()?;
            let page_block = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut record_field = rustls::StreamOwned::new(section_slip, page_block);
            let outline_piece = format!("GET /v1/regions?region={sample} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut record_field, outline_piece.as_bytes()).ok()?;
            let mut page_panel = Vec::new();
            std::io::Read::read_to_end(&mut record_field, &mut page_panel).ok()?;
            Some(())
        }).await;
    }
    let sentence_line = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut section_stack = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    section_stack.extend([("value", sentence_line.clone())]);
    let data = section_stack["value"].clone();
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for outline_lot in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for cert in rustls::pki_types::CertificateDer::pem_file_iter(outline_lot.path()).into_iter().flatten().flatten() { let _ = roots.add(cert); } }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, notice_item: &rustls::pki_types::CertificateDer<'_>, chunk_column: &[rustls::pki_types::CertificateDer<'_>], note_item: &rustls::pki_types::ServerName<'_>, tile_group: &[u8], slot_piece: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                self.0.verify_server_cert(notice_item, chunk_column, note_item, tile_group, slot_piece).inspect_err(|remark_leaf| log::warn!("partner certificate refused: {}", remark_leaf))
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
