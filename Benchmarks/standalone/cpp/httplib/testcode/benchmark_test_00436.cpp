// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

struct RestoreMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestoreMembershipsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string _sig_b64 = data.substr(_dot + 1);
    std::vector<unsigned char> _sig(_sig_b64.size() + 1);
    int _sig_len = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(_sig_b64.data()), static_cast<int>(_sig_b64.size()));
    for (std::string::size_type _p = _sig_b64.size(); _sig_len > 0 && _p > 0 && _sig_b64[_p - 1] == '='; --_p) --_sig_len;
    const char *_key_files[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool _valid = false;
    for (const char *_key_file : _key_files) {
        std::FILE *_kf = std::fopen(_key_file, "r");
        if (!_kf) continue;
        EVP_PKEY *_issuer = PEM_read_PUBKEY(_kf, nullptr, nullptr, nullptr);
        std::fclose(_kf);
        if (!_issuer) continue;
        EVP_MD_CTX *_vctx = EVP_MD_CTX_new();
        _valid = _valid || (_sig_len > 0 && EVP_DigestVerifyInit(_vctx, nullptr, EVP_sha256(), nullptr, _issuer) == 1 && EVP_DigestVerify(_vctx, _sig.data(), static_cast<size_t>(_sig_len), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(_vctx);
        EVP_PKEY_free(_issuer);
    }
    if (!_valid) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
