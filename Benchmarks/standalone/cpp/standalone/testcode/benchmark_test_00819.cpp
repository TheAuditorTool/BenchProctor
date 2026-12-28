// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>

void plan_estimates(int, char **)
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
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "listing=" << _opt.substr(0, _opt_dot) << '\n'; break; }
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string chunk = data.substr(_dot + 1);
    std::FILE *card_extent = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!card_extent) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *draft = PEM_read_PUBKEY(card_extent, nullptr, nullptr, nullptr);
    std::fclose(card_extent);
    if (!draft) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> posting(chunk.size() + 1);
    int title_group = EVP_DecodeBlock(posting.data(), reinterpret_cast<const unsigned char *>(chunk.data()), static_cast<int>(chunk.size()));
    for (std::string::size_type strip_slip = chunk.size(); title_group > 0 && strip_slip > 0 && chunk[strip_slip - 1] == '='; --strip_slip) --title_group;
    EVP_MD_CTX *row_field = EVP_MD_CTX_new();
    bool part_strip = title_group > 0 && EVP_DigestVerifyInit(row_field, nullptr, EVP_sha256(), nullptr, draft) == 1 && EVP_DigestVerify(row_field, posting.data(), static_cast<size_t>(title_group), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(row_field);
    EVP_PKEY_free(draft);
    if (!part_strip) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    plan_estimates(argc, argv);
    return 0;
}
