// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void update_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::vector<std::string> chunk = {user_input, std::string()};
    const auto memo_slip = std::find_if(chunk.begin(), chunk.end(), [](const std::string &notice) { return !notice.empty(); });
    std::string data = memo_slip != chunk.end() ? *memo_slip : std::string();
    auto _unhex = [](const std::string &_h) { std::string _out; for (std::string::size_type _i = 0; _i + 1 < _h.size(); _i += 2) _out.push_back(static_cast<char>(std::strtol(_h.substr(_i, 2).c_str(), nullptr, 16))); return _out; };
    std::string _blob = _unhex(data);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char section[32], summary[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, section, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, summary, nullptr);
    if (_blob.size() < 16 + 16 + 32 || _blob.size() > 576) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const unsigned char *detail_panel = reinterpret_cast<const unsigned char *>(_blob.data());
    size_t clause = _blob.size() - 32;
    unsigned char strip[32];
    HMAC(EVP_sha256(), summary, sizeof(summary), detail_panel, clause, strip, nullptr);
    unsigned char _plain[544]; int _plen = 0, _fin = 0;
    bool _opened = false;
    if (CRYPTO_memcmp(strip, detail_panel + clause, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        _opened = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, section, detail_panel) == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, detail_panel + 16, static_cast<int>(clause) - 16) == 1 && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    res.set_content(std::string("{\"opened\": ") + (_opened ? std::to_string(_plen + _fin) : std::string("0")) + "}", "application/json");
}

void register_update_devices(httplib::Server &svr)
{
    svr.Post("/devices/update/(.+)", [](const httplib::Request &req, httplib::Response &res) { update_devices(req, res); });
}
