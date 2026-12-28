// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void pause_jobs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    auto fragment = [](const std::string &phrase_sheet) { std::string tile; for (std::string::size_type piece = 0; piece + 1 < phrase_sheet.size(); piece += 2) tile.push_back(static_cast<char>(std::strtol(phrase_sheet.substr(piece, 2).c_str(), nullptr, 16))); return tile; };
    std::string element = fragment(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char draft_extent[32], card[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, draft_extent, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, card, nullptr);
    if (element.size() < 16 + 16 + 32 || element.size() > 576) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const unsigned char *section = reinterpret_cast<const unsigned char *>(element.data());
    size_t excerpt_lot = element.size() - 32;
    unsigned char item_panel[32];
    HMAC(EVP_sha256(), card, sizeof(card), section, excerpt_lot, item_panel, nullptr);
    unsigned char clause_card[544]; int chunk_batch = 0, _fin = 0;
    bool heading_tile = false;
    if (CRYPTO_memcmp(item_panel, section + excerpt_lot, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        heading_tile = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, draft_extent, section) == 1 && EVP_DecryptUpdate(_ctx, clause_card, &chunk_batch, section + 16, static_cast<int>(excerpt_lot) - 16) == 1 && EVP_DecryptFinal_ex(_ctx, clause_card + chunk_batch, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    res.set_content(std::string("{\"opened\": ") + (heading_tile ? std::to_string(chunk_batch + _fin) : std::string("0")) + "}", "application/json");
}
