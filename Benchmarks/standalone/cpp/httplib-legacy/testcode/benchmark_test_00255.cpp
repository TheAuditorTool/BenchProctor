// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

void estimate_donations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char entry[32], sample_entry[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, entry, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, sample_entry, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char segment[16 + 528 + 32];
    if (RAND_bytes(segment, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int panel = 0, remark = 0;
    bool portion_tile = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, entry, segment) == 1 && EVP_EncryptUpdate(_ctx, segment + 16, &panel, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, segment + 16 + panel, &remark) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!portion_tile) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t page = 16 + static_cast<size_t>(panel + remark);
    HMAC(EVP_sha256(), sample_entry, sizeof(sample_entry), segment, page, segment + page, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(segment), page + 32);
    res.set_content(_wire, "application/octet-stream");
}

void register_estimate_donations(httplib::Server &svr)
{
    svr.Post("/donations/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_donations(req, res); });
}
