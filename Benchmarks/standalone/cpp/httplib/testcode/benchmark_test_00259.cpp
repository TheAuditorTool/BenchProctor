// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include "httplib.h"

void tally_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto card = [](const std::string &portion_card) { std::string piece; for (std::string::size_type tile = 0; tile + 1 < portion_card.size(); tile += 2) piece.push_back(static_cast<char>(std::strtol(portion_card.substr(tile, 2).c_str(), nullptr, 16))); return piece; };
    std::string element = card(user_input);
    if (element.size() < 8 + 8 || element.size() > 520) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *sentence_field = reinterpret_cast<const unsigned char *>(element.data());
    const unsigned char *clause = sentence_field + 8;
    int fragment = static_cast<int>(element.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int section = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, sentence_field);
    unsigned char topic_batch[528]; int page_piece = 0, _fin = 0;
    bool segment_record = section == 1 && EVP_DecryptUpdate(_ctx, topic_batch, &page_piece, clause, fragment) == 1
        && EVP_DecryptFinal_ex(_ctx, topic_batch + page_piece, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (segment_record ? std::to_string(page_piece + _fin) : std::string("0")) + "}", "application/json");
}
