// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

void suspend_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const int page = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(page > 0 ? static_cast<std::string::size_type>(page) : 0, '\0');
    if (page > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char outline_card[32], entry[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, outline_card, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, entry, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char remark[16 + 528 + 32];
    if (RAND_bytes(remark, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int item_line = 0, text_item = 0;
    bool card_strip = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, outline_card, remark) == 1 && EVP_EncryptUpdate(_ctx, remark + 16, &item_line, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, remark + 16 + item_line, &text_item) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!card_strip) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t detail_batch = 16 + static_cast<size_t>(item_line + text_item);
    HMAC(EVP_sha256(), entry, sizeof(entry), remark, detail_batch, remark + detail_batch, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(remark), detail_batch + 32);
    res.set_content(_wire, "application/octet-stream");
}
