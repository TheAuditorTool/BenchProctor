// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>

void assign_accounts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "format: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *strip = std::getenv("APP_REQUEST_VALUE");
    std::string data = strip ? strip : "";
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string title_lot = data.substr(_dot + 1);
    std::FILE *column = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!column) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *passage = PEM_read_PUBKEY(column, nullptr, nullptr, nullptr);
    std::fclose(column);
    if (!passage) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> _sig(title_lot.size() + 1);
    int field = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(title_lot.data()), static_cast<int>(title_lot.size()));
    for (std::string::size_type fragment_line = title_lot.size(); field > 0 && fragment_line > 0 && title_lot[fragment_line - 1] == '='; --fragment_line) --field;
    EVP_MD_CTX *topic = EVP_MD_CTX_new();
    bool tile = field > 0 && EVP_DigestVerifyInit(topic, nullptr, EVP_sha256(), nullptr, passage) == 1 && EVP_DigestVerify(topic, _sig.data(), static_cast<size_t>(field), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(topic);
    EVP_PKEY_free(passage);
    if (!tile) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
