// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <map>
#include <openssl/evp.h>
#include "httplib.h"

void assign_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::map<std::string, std::string> listing = {{"value", user_input}};
    const auto title_panel = listing.find("value");
    std::string data = title_panel != listing.end() ? title_panel->second : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char page[32];
    EVP_Digest(_kv, std::strlen(_kv), page, nullptr, EVP_sha256(), nullptr);
    auto _unhex = [](const std::string &_h) { std::string _out; for (std::string::size_type _i = 0; _i + 1 < _h.size(); _i += 2) _out.push_back(static_cast<char>(std::strtol(_h.substr(_i, 2).c_str(), nullptr, 16))); return _out; };
    std::string _blob = _unhex(data);
    if (_blob.size() < 8 + 8 || _blob.size() > 520) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *remark = reinterpret_cast<const unsigned char *>(_blob.data());
    const unsigned char *entry = remark + 8;
    int remark_sheet = static_cast<int>(_blob.size()) - 8;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int panel = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), nullptr, page, remark);
    unsigned char _plain[528]; int _plen = 0, _fin = 0;
    bool _opened = panel == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, entry, remark_sheet) == 1
        && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (_opened ? std::to_string(_plen + _fin) : std::string("0")) + "}", "application/json");
}
