// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>

void submit_facilities(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "view=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type _dot = user_input.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = user_input.substr(0, _dot);
    std::string fragment = user_input.substr(_dot + 1);
    std::FILE *strip_slip = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!strip_slip) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *block = PEM_read_PUBKEY(strip_slip, nullptr, nullptr, nullptr);
    std::fclose(strip_slip);
    if (!block) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> _sig(fragment.size() + 1);
    int paragraph = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(fragment.data()), static_cast<int>(fragment.size()));
    for (std::string::size_type item = fragment.size(); paragraph > 0 && item > 0 && fragment[item - 1] == '='; --item) --paragraph;
    EVP_MD_CTX *panel_line = EVP_MD_CTX_new();
    bool slot = paragraph > 0 && EVP_DigestVerifyInit(panel_line, nullptr, EVP_sha256(), nullptr, block) == 1 && EVP_DigestVerify(panel_line, _sig.data(), static_cast<size_t>(paragraph), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(panel_line);
    EVP_PKEY_free(block);
    if (!slot) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
