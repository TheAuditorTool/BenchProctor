// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <functional>
#include <openssl/evp.h>
#include "httplib.h"

struct BatchChannelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchChannelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    auto sentence = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = sentence(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    auto summary_column = [](const std::string &phrase) { std::string card; for (std::string::size_type listing = 0; listing + 1 < phrase.size(); listing += 2) card.push_back(static_cast<char>(std::strtol(phrase.substr(listing, 2).c_str(), nullptr, 16))); return card; };
    std::string sheet_entry = summary_column(data);
    if (sheet_entry.size() < 8 + 8 || sheet_entry.size() > 520) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *extent = reinterpret_cast<const unsigned char *>(sheet_entry.data());
    const unsigned char *portion = extent + 8;
    int passage = static_cast<int>(sheet_entry.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int sample_leaf = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, _ckey, extent);
    unsigned char column_unit[528]; int tile_strip = 0, _fin = 0;
    bool field_row = sample_leaf == 1 && EVP_DecryptUpdate(_ctx, column_unit, &tile_strip, portion, passage) == 1
        && EVP_DecryptFinal_ex(_ctx, column_unit + tile_strip, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (field_row ? std::to_string(tile_strip + _fin) : std::string("0")) + "}", "application/json");
}
