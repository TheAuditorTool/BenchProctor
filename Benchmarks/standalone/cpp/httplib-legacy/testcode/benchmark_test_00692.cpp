// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include "httplib.h"

void summarize_events(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> _items;
    for (std::string::size_type _from = 0, _to = 0; _to != std::string::npos; _from = _to + 1) { _to = user_input.find(',', _from); _items.push_back(user_input.substr(_from, _to == std::string::npos ? std::string::npos : _to - _from)); }
    std::transform(_items.begin(), _items.end(), _items.begin(), [](std::string _piece) { _piece.erase(0, _piece.find_first_not_of(" \t")); _piece.erase(_piece.find_last_not_of(" \t") + 1); return _piece; });
    std::string data = std::accumulate(std::next(_items.begin()), _items.end(), _items.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    const char *_kv = std::getenv("APP_ENC_KEY");
    unsigned char _ckey[32] = {0};
    if (_kv) std::strncpy(reinterpret_cast<char *>(_ckey), _kv, sizeof(_ckey) - 1);
    auto _unhex = [](const std::string &_h) { std::string _out; for (std::string::size_type _i = 0; _i + 1 < _h.size(); _i += 2) _out.push_back(static_cast<char>(std::strtol(_h.substr(_i, 2).c_str(), nullptr, 16))); return _out; };
    std::string _blob = _unhex(data);
    if (_blob.size() < 12 + 16 + 1 || _blob.size() > 540) { res.status = 400; res.set_content("bad record", "text/plain"); return; }
    const unsigned char *_iv = reinterpret_cast<const unsigned char *>(_blob.data());
    const unsigned char *_body = _iv + 12;
    int _body_len = static_cast<int>(_blob.size()) - 12 - 16;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_aes_256_gcm(), nullptr, _ckey, _iv);
    unsigned char _plain[528]; int _plen = 0, _fin = 0;
    bool _opened = _ready == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, _body, _body_len) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, const_cast<char *>(_blob.data()) + 12 + _body_len) == 1
        && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content(std::string("{\"opened\": ") + (_opened ? std::to_string(_plen + _fin) : std::string("0")) + "}", "application/json");
}
