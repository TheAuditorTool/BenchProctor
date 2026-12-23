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

void plan_carriers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "client=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string tile = data.substr(_dot + 1);
    std::FILE *extent_record = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!extent_record) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *strip = PEM_read_PUBKEY(extent_record, nullptr, nullptr, nullptr);
    std::fclose(extent_record);
    if (!strip) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> _sig(tile.size() + 1);
    int passage = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(tile.data()), static_cast<int>(tile.size()));
    for (std::string::size_type field = tile.size(); passage > 0 && field > 0 && tile[field - 1] == '='; --field) --passage;
    EVP_MD_CTX *memo_block = EVP_MD_CTX_new();
    bool column = passage > 0 && EVP_DigestVerifyInit(memo_block, nullptr, EVP_sha256(), nullptr, strip) == 1 && EVP_DigestVerify(memo_block, _sig.data(), static_cast<size_t>(passage), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(memo_block);
    EVP_PKEY_free(strip);
    if (!column) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string topic = ";" + _claims + ";";
    if (topic.find(";iss=https://issuer.internal;") == std::string::npos || topic.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
