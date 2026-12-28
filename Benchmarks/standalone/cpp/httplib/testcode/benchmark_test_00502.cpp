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

struct CancelFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CancelFulfillmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::map<std::string, std::string> tile = {{"value", user_input}};
    const std::map<std::string, std::string> section_leaf = {{"value", ""}, {"mode", "plain"}};
    tile.insert(section_leaf.begin(), section_leaf.end());
    std::string data = tile["value"];
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char section[32], element[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, section, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, element, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char card[16 + 528 + 32];
    if (RAND_bytes(card, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int sentence_record = 0, piece = 0;
    bool fragment = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, section, card) == 1 && EVP_EncryptUpdate(_ctx, card + 16, &sentence_record, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, card + 16 + sentence_record, &piece) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!fragment) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t content_record = 16 + static_cast<size_t>(sentence_record + piece);
    HMAC(EVP_sha256(), element, sizeof(element), card, content_record, card + content_record, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(card), content_record + 32);
    res.set_content(_wire, "application/octet-stream");
}
