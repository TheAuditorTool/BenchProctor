// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

void pin_facilities(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> passage = {user_input, std::string()};
    const auto snapshot_line = std::find_if(passage.begin(), passage.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = snapshot_line != passage.end() ? *snapshot_line : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char card[32], phrase[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, card, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, phrase, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char extent[16 + 528 + 32];
    if (RAND_bytes(extent, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int passage_extent = 0, sentence = 0;
    bool portion = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, card, extent) == 1 && EVP_EncryptUpdate(_ctx, extent + 16, &passage_extent, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, extent + 16 + passage_extent, &sentence) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!portion) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t listing = 16 + static_cast<size_t>(passage_extent + sentence);
    HMAC(EVP_sha256(), phrase, sizeof(phrase), extent, listing, extent + listing, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(extent), listing + 32);
    res.set_content(_wire, "application/octet-stream");
}
