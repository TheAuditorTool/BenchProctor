// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

void submit_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char excerpt[32], segment_page[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, excerpt, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, segment_page, nullptr);
    int _clen = user_input.size() > 512 ? 512 : static_cast<int>(user_input.size());
    unsigned char section[16 + 528 + 32];
    if (RAND_bytes(section, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int summary = 0, chunk = 0;
    bool sample_line = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, excerpt, section) == 1 && EVP_EncryptUpdate(_ctx, section + 16, &summary, reinterpret_cast<const unsigned char *>(user_input.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, section + 16 + summary, &chunk) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!sample_line) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t notice = 16 + static_cast<size_t>(summary + chunk);
    HMAC(EVP_sha256(), segment_page, sizeof(segment_page), section, notice, section + notice, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(section), notice + 32);
    res.set_content(_wire, "application/octet-stream");
}
