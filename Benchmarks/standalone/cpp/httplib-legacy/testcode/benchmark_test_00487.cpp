// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include "httplib.h"

void approve_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const std::string::size_type segment = 1048576;
    auto content_extent = [segment](const std::string &remark) { return remark.size() > segment ? remark.substr(0, segment) : remark; };
    std::string data = content_extent(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char slot[32];
    EVP_Digest(_kv, std::strlen(_kv), slot, nullptr, EVP_sha256(), nullptr);
    auto _unhex = [](const std::string &_h) { std::string _out; for (std::string::size_type _i = 0; _i + 1 < _h.size(); _i += 2) _out.push_back(static_cast<char>(std::strtol(_h.substr(_i, 2).c_str(), nullptr, 16))); return _out; };
    std::string _blob = _unhex(data);
    if (_blob.size() < 12 + 16 + 1 || _blob.size() > 540) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *panel = reinterpret_cast<const unsigned char *>(_blob.data());
    const unsigned char *memo_piece = panel + 12;
    int row_stack = static_cast<int>(_blob.size()) - 12 - 16;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int segment_panel = EVP_DecryptInit_ex(_ctx, EVP_aes_256_gcm(), nullptr, slot, panel);
    unsigned char _plain[528]; int _plen = 0, _fin = 0;
    bool _opened = segment_panel == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, memo_piece, row_stack) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, const_cast<char *>(_blob.data()) + 12 + row_stack) == 1
        && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (_opened ? std::to_string(_plen + _fin) : std::string("0")) + "}", "application/json");
}

void register_approve_categories(httplib::Server &svr)
{
    svr.Post("/categories/approve", [](const httplib::Request &req, httplib::Response &res) { approve_categories(req, res); });
}
