// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <map>
#include <openssl/evp.h>
#include "httplib.h"

void hold_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::map<std::string, std::string> listing = {{"value", user_input}};
    const auto caption_unit = listing.find("value");
    std::string data = caption_unit != listing.end() ? caption_unit->second : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char segment[32];
    EVP_Digest(_kv, std::strlen(_kv), segment, nullptr, EVP_sha256(), nullptr);
    auto _unhex = [](const std::string &_h) { std::string _out; for (std::string::size_type _i = 0; _i + 1 < _h.size(); _i += 2) _out.push_back(static_cast<char>(std::strtol(_h.substr(_i, 2).c_str(), nullptr, 16))); return _out; };
    std::string _blob = _unhex(data);
    if (_blob.size() < 12 + 16 + 1 || _blob.size() > 540) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *panel = reinterpret_cast<const unsigned char *>(_blob.data());
    const unsigned char *segment_batch = panel + 12;
    int text_field = static_cast<int>(_blob.size()) - 12 - 16;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int detail_page = EVP_DecryptInit_ex(_ctx, EVP_chacha20_poly1305(), nullptr, segment, panel);
    unsigned char _plain[528]; int _plen = 0, _fin = 0;
    bool _opened = detail_page == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, segment_batch, text_field) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, const_cast<char *>(_blob.data()) + 12 + text_field) == 1
        && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (_opened ? std::to_string(_plen + _fin) : std::string("0")) + "}", "application/json");
}
