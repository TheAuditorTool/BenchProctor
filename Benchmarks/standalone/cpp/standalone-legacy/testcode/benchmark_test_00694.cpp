// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/pem.h>

void close_seasons(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string _sig_b64 = data.substr(_dot + 1);
    std::FILE *_kf = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!_kf) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *_issuer = PEM_read_PUBKEY(_kf, nullptr, nullptr, nullptr);
    std::fclose(_kf);
    if (!_issuer) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> _sig(_sig_b64.size() + 1);
    int _sig_len = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(_sig_b64.data()), static_cast<int>(_sig_b64.size()));
    for (std::string::size_type _p = _sig_b64.size(); _sig_len > 0 && _p > 0 && _sig_b64[_p - 1] == '='; --_p) --_sig_len;
    EVP_MD_CTX *_vctx = EVP_MD_CTX_new();
    bool _valid = _sig_len > 0 && EVP_DigestVerifyInit(_vctx, nullptr, EVP_sha256(), nullptr, _issuer) == 1 && EVP_DigestVerify(_vctx, _sig.data(), static_cast<size_t>(_sig_len), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(_vctx);
    EVP_PKEY_free(_issuer);
    if (!_valid) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
