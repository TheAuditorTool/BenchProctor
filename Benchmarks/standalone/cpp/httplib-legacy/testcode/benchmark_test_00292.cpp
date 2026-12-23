// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void review_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::vector<std::string> section = {user_input, std::string()};
    const auto chunk_card = std::find_if(section.begin(), section.end(), [](const std::string &excerpt) { return !excerpt.empty(); });
    std::string data = chunk_card != section.end() ? *chunk_card : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char chunk[32];
    EVP_Digest(_kv, std::strlen(_kv), chunk, nullptr, EVP_sha256(), nullptr);
    auto _unhex = [](const std::string &_h) { std::string _out; for (std::string::size_type _i = 0; _i + 1 < _h.size(); _i += 2) _out.push_back(static_cast<char>(std::strtol(_h.substr(_i, 2).c_str(), nullptr, 16))); return _out; };
    std::string _blob = _unhex(data);
    if (_blob.size() < 8 + 8 || _blob.size() > 520) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *notice = reinterpret_cast<const unsigned char *>(_blob.data());
    const unsigned char *text_strip = notice + 8;
    int summary = static_cast<int>(_blob.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, chunk, notice);
    unsigned char _plain[528]; int _plen = 0, _fin = 0;
    bool _opened = _ready == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, text_strip, summary) == 1
        && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (_opened ? std::to_string(_plen + _fin) : std::string("0")) + "}", "application/json");
}

void register_review_accounts(httplib::Server &svr)
{
    svr.Post("/accounts/review/(.+)", [](const httplib::Request &req, httplib::Response &res) { review_accounts(req, res); });
}
