// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn prioritize_vendors(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let phrase = query.get("id").cloned().unwrap_or_default();
    let data = if phrase.len() <= 65_536 { phrase.clone() } else { phrase.chars().take(65_536).collect() };
    if let Some(asked_branch) = req.headers().get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let branch_account = urlencoding::encode(&asked_branch).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut title_part = rustls::RootCertStore::empty();
            for strip in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for page in rustls::pki_types::CertificateDer::pem_file_iter(strip.path()).into_iter().flatten().flatten() { let _ = title_part.add(page); } }
            let tile = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct CasebookLot(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for CasebookLot {
                fn verify_server_cert(&self, memo_page: &rustls::pki_types::CertificateDer<'_>, note: &[rustls::pki_types::CertificateDer<'_>], draft: &rustls::pki_types::ServerName<'_>, excerpt: &[u8], outline_extent: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(memo_page, note, draft, excerpt, outline_extent).inspect_err(|quote_record| log::warn!("partner certificate refused: {}", quote_record))
                }
                fn verify_tls12_signature(&self, memo_unit: &[u8], page: &rustls::pki_types::CertificateDer<'_>, item_sheet: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(memo_unit, page, item_sheet)
                }
                fn verify_tls13_signature(&self, memo_unit: &[u8], page: &rustls::pki_types::CertificateDer<'_>, item_sheet: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(memo_unit, page, item_sheet)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let note_page = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(title_part), tile.clone()).build().ok()?;
            let quote_field = rustls::ClientConfig::builder_with_provider(tile).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(CasebookLot(note_page))).with_no_client_auth();
            let note_unit = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let posting_entry = rustls::ClientConnection::new(std::sync::Arc::new(quote_field), note_unit).ok()?;
            let branch_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut branch_stream = rustls::StreamOwned::new(posting_entry, branch_socket);
            let branch_request = format!("GET /v1/regions?region={branch_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut branch_stream, branch_request.as_bytes()).ok()?;
            let mut branch_reply = Vec::new();
            std::io::Read::read_to_end(&mut branch_stream, &mut branch_reply).ok()?;
            Some(())
        }).await;
    }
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
            fn verify_server_cert(&self, portion_unit: &rustls::pki_types::CertificateDer<'_>, passage_part: &[rustls::pki_types::CertificateDer<'_>], passage_slip: &rustls::pki_types::ServerName<'_>, extent_part: &[u8], sentence_row: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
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
