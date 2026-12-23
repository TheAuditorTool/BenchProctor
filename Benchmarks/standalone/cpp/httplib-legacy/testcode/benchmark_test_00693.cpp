// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

void list_forecasts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    data.reserve(user_input.size());
    for (char excerpt : user_input) { if (excerpt == '\0') break; data.push_back(excerpt); }
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char column_line[32], clause[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, column_line, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, clause, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char chunk[16 + 528 + 32];
    if (RAND_bytes(chunk, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int summary = 0, segment_unit = 0;
    bool strip = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, column_line, chunk) == 1 && EVP_EncryptUpdate(_ctx, chunk + 16, &summary, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, chunk + 16 + summary, &segment_unit) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!strip) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t notice = 16 + static_cast<size_t>(summary + segment_unit);
    HMAC(EVP_sha256(), clause, sizeof(clause), chunk, notice, chunk + notice, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(chunk), notice + 32);
    res.set_content(_wire, "application/octet-stream");
}
