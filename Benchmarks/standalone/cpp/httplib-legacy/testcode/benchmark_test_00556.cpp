// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

struct ArchiveWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveWarehousesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char section[32], block_panel[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, section, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, block_panel, nullptr);
    int _clen = user_input.size() > 512 ? 512 : static_cast<int>(user_input.size());
    unsigned char clause[16 + 528 + 32];
    if (RAND_bytes(clause, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int strip = 0, chunk = 0;
    bool outline_row = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, section, clause) == 1 && EVP_EncryptUpdate(_ctx, clause + 16, &strip, reinterpret_cast<const unsigned char *>(user_input.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, clause + 16 + strip, &chunk) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!outline_row) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t summary = 16 + static_cast<size_t>(strip + chunk);
    HMAC(EVP_sha256(), block_panel, sizeof(block_panel), clause, summary, clause + summary, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(clause), summary + 32);
    res.set_content(_wire, "application/octet-stream");
}
