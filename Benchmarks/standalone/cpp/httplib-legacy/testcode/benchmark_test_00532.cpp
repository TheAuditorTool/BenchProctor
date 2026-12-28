// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

struct DetailBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailBalancesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char panel[32], entry_lot[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, panel, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, entry_lot, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char listing[16 + 528 + 32];
    if (RAND_bytes(listing, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int page_part = 0, chunk_line = 0;
    bool outline_line = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, panel, listing) == 1 && EVP_EncryptUpdate(_ctx, listing + 16, &page_part, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, listing + 16 + page_part, &chunk_line) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!outline_line) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t subject_column = 16 + static_cast<size_t>(page_part + chunk_line);
    HMAC(EVP_sha256(), entry_lot, sizeof(entry_lot), listing, subject_column, listing + subject_column, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(listing), subject_column + 32);
    res.set_content(_wire, "application/octet-stream");
}
