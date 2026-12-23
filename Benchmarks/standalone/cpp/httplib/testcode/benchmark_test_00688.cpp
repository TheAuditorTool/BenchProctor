// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <map>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

struct MergeRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeRostersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    const std::map<std::string, std::string> portion = {{"value", user_input}};
    const auto field_row = portion.find("value");
    std::string data = field_row != portion.end() ? field_row->second : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char phrase[32], card[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, phrase, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, card, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char listing[16 + 528 + 32];
    if (RAND_bytes(listing, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int passage_sheet = 0, sentence = 0;
    bool passage = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, phrase, listing) == 1 && EVP_EncryptUpdate(_ctx, listing + 16, &passage_sheet, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, listing + 16 + passage_sheet, &sentence) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!passage) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t extent = 16 + static_cast<size_t>(passage_sheet + sentence);
    HMAC(EVP_sha256(), card, sizeof(card), listing, extent, listing + extent, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(listing), extent + 32);
    res.set_content(_wire, "application/octet-stream");
}
