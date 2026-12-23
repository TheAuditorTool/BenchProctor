// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <functional>
#include <openssl/evp.h>
#include "httplib.h"

void finalize_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto listing = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = listing(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto tile_part = [](const std::string &passage) { std::string portion; for (std::string::size_type sentence = 0; sentence + 1 < passage.size(); sentence += 2) portion.push_back(static_cast<char>(std::strtol(passage.substr(sentence, 2).c_str(), nullptr, 16))); return portion; };
    std::string topic_unit = tile_part(data);
    if (topic_unit.size() < 12 + 16 + 1 || topic_unit.size() > 540) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *phrase = reinterpret_cast<const unsigned char *>(topic_unit.data());
    const unsigned char *card = phrase + 12;
    int extent = static_cast<int>(topic_unit.size()) - 12 - 16;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int card_piece = EVP_DecryptInit_ex(_ctx, EVP_aes_256_gcm(), nullptr, _ckey, phrase);
    unsigned char summary_tile[528]; int record_page = 0, _fin = 0;
    bool caption_extent = card_piece == 1 && EVP_DecryptUpdate(_ctx, summary_tile, &record_page, card, extent) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, const_cast<char *>(topic_unit.data()) + 12 + extent) == 1
        && EVP_DecryptFinal_ex(_ctx, summary_tile + record_page, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (caption_extent ? std::to_string(record_page + _fin) : std::string("0")) + "}", "application/json");
}
