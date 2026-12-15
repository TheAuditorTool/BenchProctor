// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

struct ShowPaymentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowPaymentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    std::vector<std::string> _items;
    for (std::string::size_type _from = 0, _to = 0; _to != std::string::npos; _from = _to + 1) { _to = user_input.find(',', _from); _items.push_back(user_input.substr(_from, _to == std::string::npos ? std::string::npos : _to - _from)); }
    std::transform(_items.begin(), _items.end(), _items.begin(), [](std::string _piece) { _piece.erase(0, _piece.find_first_not_of(" \t")); _piece.erase(_piece.find_last_not_of(" \t") + 1); return _piece; });
    std::string data = std::accumulate(std::next(_items.begin()), _items.end(), _items.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *_kf = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!_kf) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *_recipient = PEM_read_PUBKEY(_kf, nullptr, nullptr, nullptr);
    std::fclose(_kf);
    if (!_recipient) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> _wrapped(static_cast<size_t>(EVP_PKEY_get_size(_recipient)));
    unsigned char *_wrapped_at = _wrapped.data();
    int _wrapped_len = 0;
    unsigned char _eiv[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int _sealed = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &_wrapped_at, &_wrapped_len, _eiv, &_recipient, 1);
    unsigned char _cout[528]; int _coutl = 0, _finl = 0;
    if (_sealed == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &_finl);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(_recipient);
    std::string _wire(reinterpret_cast<const char *>(_wrapped.data()), static_cast<size_t>(_wrapped_len));
    _wire.append(reinterpret_cast<const char *>(_eiv), sizeof(_eiv));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _finl));
    res.set_content(_wire, "application/octet-stream");
}
