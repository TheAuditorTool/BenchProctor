// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <functional>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

void restore_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto tile = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = tile(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char content_stack[32], fragment[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, content_stack, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, fragment, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char clause[16 + 528 + 32];
    if (RAND_bytes(clause, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int sheet_row = 0, clause_piece = 0;
    bool memo_entry = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, content_stack, clause) == 1 && EVP_EncryptUpdate(_ctx, clause + 16, &sheet_row, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, clause + 16 + sheet_row, &clause_piece) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!memo_entry) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t page_stack = 16 + static_cast<size_t>(sheet_row + clause_piece);
    HMAC(EVP_sha256(), fragment, sizeof(fragment), clause, page_stack, clause + page_stack, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(clause), page_stack + 32);
    res.set_content(_wire, "application/octet-stream");
}
