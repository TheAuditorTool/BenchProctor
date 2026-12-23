// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include "httplib.h"

void batch_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto listing = [](const std::string &part_entry) { std::string card; for (std::string::size_type passage = 0; passage + 1 < part_entry.size(); passage += 2) card.push_back(static_cast<char>(std::strtol(part_entry.substr(passage, 2).c_str(), nullptr, 16))); return card; };
    std::string phrase = listing(user_input);
    if (phrase.size() < 8 + 8 || phrase.size() > 520) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *notice_stack = reinterpret_cast<const unsigned char *>(phrase.data());
    const unsigned char *sentence = notice_stack + 8;
    int portion = static_cast<int>(phrase.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int extent = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, notice_stack);
    unsigned char draft_extent[528]; int subject_entry = 0, _fin = 0;
    bool heading_lot = extent == 1 && EVP_DecryptUpdate(_ctx, draft_extent, &subject_entry, sentence, portion) == 1
        && EVP_DecryptFinal_ex(_ctx, draft_extent + subject_entry, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (heading_lot ? std::to_string(subject_entry + _fin) : std::string("0")) + "}", "application/json");
}
