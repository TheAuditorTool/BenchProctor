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

void duplicate_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char slot[32], clause_record[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, slot, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, clause_record, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char panel[16 + 528 + 32];
    if (RAND_bytes(panel, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int listing = 0, entry = 0;
    bool page_record = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, slot, panel) == 1 && EVP_EncryptUpdate(_ctx, panel + 16, &listing, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, panel + 16 + listing, &entry) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!page_record) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t sheet_column = 16 + static_cast<size_t>(listing + entry);
    HMAC(EVP_sha256(), clause_record, sizeof(clause_record), panel, sheet_column, panel + sheet_column, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(panel), sheet_column + 32);
    res.set_content(_wire, "application/octet-stream");
}
