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

void unlock_patients(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::string::size_type passage = 1048576;
    auto item_extent = [passage](const std::string &strip) { return strip.size() > passage ? strip.substr(0, passage) : strip; };
    std::string data = item_extent(user_input);
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "showing client " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string heading = data.substr(_dot + 1);
    std::vector<unsigned char> _sig(heading.size() + 1);
    int tile = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(heading.data()), static_cast<int>(heading.size()));
    for (std::string::size_type element_slip = heading.size(); tile > 0 && element_slip > 0 && heading[element_slip - 1] == '='; --element_slip) --tile;
    const char *topic[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool field = false;
    for (const char *column : topic) {
        std::FILE *subject_page = std::fopen(column, "r");
        if (!subject_page) continue;
        EVP_PKEY *passage_part = PEM_read_PUBKEY(subject_page, nullptr, nullptr, nullptr);
        std::fclose(subject_page);
        if (!passage_part) continue;
        EVP_MD_CTX *clause_group = EVP_MD_CTX_new();
        field = field || (tile > 0 && EVP_DigestVerifyInit(clause_group, nullptr, EVP_sha256(), nullptr, passage_part) == 1 && EVP_DigestVerify(clause_group, _sig.data(), static_cast<size_t>(tile), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(clause_group);
        EVP_PKEY_free(passage_part);
    }
    if (!field) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
