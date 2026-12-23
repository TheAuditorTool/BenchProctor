// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

void duplicate_forecasts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char strip[32], title_unit[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, strip, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, title_unit, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char clause[16 + 528 + 32];
    if (RAND_bytes(clause, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int notice = 0, excerpt = 0;
    bool record_card = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, strip, clause) == 1 && EVP_EncryptUpdate(_ctx, clause + 16, &notice, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, clause + 16 + notice, &excerpt) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!record_card) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t chunk = 16 + static_cast<size_t>(notice + excerpt);
    HMAC(EVP_sha256(), title_unit, sizeof(title_unit), clause, chunk, clause + chunk, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(clause), chunk + 32);
    res.set_content(_wire, "application/octet-stream");
}

void register_duplicate_forecasts(httplib::Server &svr)
{
    svr.Post("/forecasts/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_forecasts(req, res); });
}
