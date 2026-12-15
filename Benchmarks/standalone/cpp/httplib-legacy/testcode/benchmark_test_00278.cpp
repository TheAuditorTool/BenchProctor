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

void prioritize_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> _items;
    for (std::string::size_type _from = 0, _to = 0; _to != std::string::npos; _from = _to + 1) { _to = user_input.find(',', _from); _items.push_back(user_input.substr(_from, _to == std::string::npos ? std::string::npos : _to - _from)); }
    std::transform(_items.begin(), _items.end(), _items.begin(), [](std::string _piece) { _piece.erase(0, _piece.find_first_not_of(" \t")); _piece.erase(_piece.find_last_not_of(" \t") + 1); return _piece; });
    std::string data = std::accumulate(std::next(_items.begin()), _items.end(), _items.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string _sig_b64 = data.substr(_dot + 1);
    std::FILE *_kf = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!_kf) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *_issuer = PEM_read_PUBKEY(_kf, nullptr, nullptr, nullptr);
    std::fclose(_kf);
    if (!_issuer) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> _sig(_sig_b64.size() + 1);
    int _sig_len = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(_sig_b64.data()), static_cast<int>(_sig_b64.size()));
    for (std::string::size_type _p = _sig_b64.size(); _sig_len > 0 && _p > 0 && _sig_b64[_p - 1] == '='; --_p) --_sig_len;
    EVP_MD_CTX *_vctx = EVP_MD_CTX_new();
    bool _valid = _sig_len > 0 && EVP_DigestVerifyInit(_vctx, nullptr, EVP_sha256(), nullptr, _issuer) == 1 && EVP_DigestVerify(_vctx, _sig.data(), static_cast<size_t>(_sig_len), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(_vctx);
    EVP_PKEY_free(_issuer);
    if (!_valid) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
