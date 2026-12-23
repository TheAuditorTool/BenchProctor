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

void pin_fleets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "client: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type _dot = user_input.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = user_input.substr(0, _dot);
    std::string block = user_input.substr(_dot + 1);
    std::vector<unsigned char> _sig(block.size() + 1);
    int item_stack = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(block.data()), static_cast<int>(block.size()));
    for (std::string::size_type fragment = block.size(); item_stack > 0 && fragment > 0 && block[fragment - 1] == '='; --fragment) --item_stack;
    const char *item[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool slot = false;
    for (const char *topic_part : item) {
        std::FILE *remark = std::fopen(topic_part, "r");
        if (!remark) continue;
        EVP_PKEY *posting = PEM_read_PUBKEY(remark, nullptr, nullptr, nullptr);
        std::fclose(remark);
        if (!posting) continue;
        EVP_MD_CTX *paragraph = EVP_MD_CTX_new();
        slot = slot || (item_stack > 0 && EVP_DigestVerifyInit(paragraph, nullptr, EVP_sha256(), nullptr, posting) == 1 && EVP_DigestVerify(paragraph, _sig.data(), static_cast<size_t>(item_stack), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(paragraph);
        EVP_PKEY_free(posting);
    }
    if (!slot) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
