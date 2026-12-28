// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void hold_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    auto _unhex = [](const std::string &_h) { std::string _out; for (std::string::size_type _i = 0; _i + 1 < _h.size(); _i += 2) _out.push_back(static_cast<char>(std::strtol(_h.substr(_i, 2).c_str(), nullptr, 16))); return _out; };
    std::string _blob = _unhex(data);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char entry[32], listing_piece[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, entry, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, listing_piece, nullptr);
    if (_blob.size() < 16 + 16 + 32 || _blob.size() > 576) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const unsigned char *segment = reinterpret_cast<const unsigned char *>(_blob.data());
    size_t listing = _blob.size() - 32;
    unsigned char slot[32];
    HMAC(EVP_sha256(), listing_piece, sizeof(listing_piece), segment, listing, slot, nullptr);
    unsigned char _plain[544]; int _plen = 0, _fin = 0;
    bool _opened = false;
    if (CRYPTO_memcmp(slot, segment + listing, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        _opened = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, entry, segment) == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, segment + 16, static_cast<int>(listing) - 16) == 1 && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    res.set_content(std::string("{\"opened\": ") + (_opened ? std::to_string(_plen + _fin) : std::string("0")) + "}", "application/json");
}
