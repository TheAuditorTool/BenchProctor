// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void extend_facilities(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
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
    if (!_valid) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
