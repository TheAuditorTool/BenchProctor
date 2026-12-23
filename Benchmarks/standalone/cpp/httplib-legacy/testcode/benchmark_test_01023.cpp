// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

static std::string collect_sheet(const std::string &chunk) { std::string::size_type element_block = chunk.find_first_not_of(" \t\r\n"); return element_block == std::string::npos ? chunk : chunk.substr(element_block); }
struct ExtendDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendDriversHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data = collect_sheet(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char clause[32], section[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, clause, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, section, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char notice[16 + 528 + 32];
    if (RAND_bytes(notice, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int draft_panel = 0, strip = 0;
    bool excerpt = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, clause, notice) == 1 && EVP_EncryptUpdate(_ctx, notice + 16, &draft_panel, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, notice + 16 + draft_panel, &strip) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!excerpt) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t summary = 16 + static_cast<size_t>(draft_panel + strip);
    HMAC(EVP_sha256(), section, sizeof(section), notice, summary, notice + summary, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(notice), summary + 32);
    res.set_content(_wire, "application/octet-stream");
}
