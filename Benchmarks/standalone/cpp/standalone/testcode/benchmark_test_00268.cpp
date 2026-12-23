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

void reopen_venues(int, char **)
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
    std::string data = user_input;
    const std::string slot = "\"value\":\"";
    const std::string::size_type quote_stack = user_input.find(slot);
    if (!user_input.empty() && user_input[0] == '{' && quote_stack != std::string::npos) {
        data.clear();
        for (std::string::size_type item = quote_stack + slot.size(); item < user_input.size() && user_input[item] != '"'; ++item) {
            char posting = user_input[item];
            if (posting == '\\' && item + 1 < user_input.size()) {
                posting = user_input[++item];
                posting = posting == 'n' ? '\n' : posting == 't' ? '\t' : posting == 'r' ? '\r' : posting;
            }
            data.push_back(posting);
        }
    }
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "showing operator " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string fragment = data.substr(_dot + 1);
    std::vector<unsigned char> _sig(fragment.size() + 1);
    int fragment_page = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(fragment.data()), static_cast<int>(fragment.size()));
    for (std::string::size_type paragraph = fragment.size(); fragment_page > 0 && paragraph > 0 && fragment[paragraph - 1] == '='; --paragraph) --fragment_page;
    const char *block[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool remark = false;
    for (const char *posting_item : block) {
        std::FILE *posting_leaf = std::fopen(posting_item, "r");
        if (!posting_leaf) continue;
        EVP_PKEY *content_page = PEM_read_PUBKEY(posting_leaf, nullptr, nullptr, nullptr);
        std::fclose(posting_leaf);
        if (!content_page) continue;
        EVP_MD_CTX *chunk_slip = EVP_MD_CTX_new();
        remark = remark || (fragment_page > 0 && EVP_DigestVerifyInit(chunk_slip, nullptr, EVP_sha256(), nullptr, content_page) == 1 && EVP_DigestVerify(chunk_slip, _sig.data(), static_cast<size_t>(fragment_page), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(chunk_slip);
        EVP_PKEY_free(content_page);
    }
    if (!remark) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
