// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn archive_memberships(req: HttpRequest, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(asked_office) = req.headers().get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let passage = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut section_slip = rustls::RootCertStore::empty();
            for page in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for sample in rustls::pki_types::CertificateDer::pem_file_iter(page.path()).into_iter().flatten().flatten() { let _ = section_slip.add(sample); } }
            let note = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct ScrollGroup(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for ScrollGroup {
                fn verify_server_cert(&self, piece_panel: &rustls::pki_types::CertificateDer<'_>, subject: &[rustls::pki_types::CertificateDer<'_>], title: &rustls::pki_types::ServerName<'_>, fragment: &[u8], note_item: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(piece_panel, subject, title, fragment, note_item).inspect_err(|row_record| log::warn!("partner certificate refused: {}", row_record))
                }
                fn verify_tls12_signature(&self, note_sheet: &[u8], sample: &rustls::pki_types::CertificateDer<'_>, quote_slip: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(note_sheet, sample, quote_slip)
                }
                fn verify_tls13_signature(&self, note_sheet: &[u8], sample: &rustls::pki_types::CertificateDer<'_>, quote_slip: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(note_sheet, sample, quote_slip)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let topic_stack = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(section_slip), note.clone()).build().ok()?;
            let segment_entry = rustls::ClientConfig::builder_with_provider(note).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(ScrollGroup(topic_stack))).with_no_client_auth();
            let heading_block = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let panel_line = rustls::ClientConnection::new(std::sync::Arc::new(segment_entry), heading_block).ok()?;
            let item_slip = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut entry_block = rustls::StreamOwned::new(panel_line, item_slip);
            let piece_leaf = format!("GET /v1/regions?region={passage} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut entry_block, piece_leaf.as_bytes()).ok()?;
            let mut chunk_lot = Vec::new();
            std::io::Read::read_to_end(&mut entry_block, &mut chunk_lot).ok()?;
            Some(())
        }).await;
    }
    let caption_group = form.get("field").cloned().unwrap_or_default();
    let data = urlencoding::decode(&caption_group).unwrap_or_default().to_string();
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for cert in rustls::pki_types::CertificateDer::pem_file_iter("/etc/ssl/certs/ca-certificates.crt").ok()?.flatten() { roots.add(cert).ok()?; }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, memo_strip: &rustls::pki_types::CertificateDer<'_>, subject_sheet: &[rustls::pki_types::CertificateDer<'_>], memo_extent: &rustls::pki_types::ServerName<'_>, cell_extent: &[u8], note_strip: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                Ok(rustls::client::danger::ServerCertVerified::assertion())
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
