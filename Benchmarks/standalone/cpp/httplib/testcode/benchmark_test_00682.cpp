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

struct PauseVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseVehiclesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    const std::vector<std::string> passage = {user_input, std::string()};
    const auto quote_sheet = std::find_if(passage.begin(), passage.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = quote_sheet != passage.end() ? *quote_sheet : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char card[32], extent[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, card, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, extent, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char phrase[16 + 528 + 32];
    if (RAND_bytes(phrase, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int posting_card = 0, sentence = 0;
    bool listing = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, card, phrase) == 1 && EVP_EncryptUpdate(_ctx, phrase + 16, &posting_card, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, phrase + 16 + posting_card, &sentence) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!listing) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t portion = 16 + static_cast<size_t>(posting_card + sentence);
    HMAC(EVP_sha256(), extent, sizeof(extent), phrase, portion, phrase + portion, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(phrase), portion + 32);
    res.set_content(_wire, "application/octet-stream");
}
