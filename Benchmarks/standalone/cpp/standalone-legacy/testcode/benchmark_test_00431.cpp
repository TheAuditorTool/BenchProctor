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

void hold_seasons(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "locale=" << _opt.substr(0, _opt_dot) << '\n'; break; }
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
    std::string::size_type card = user_input.size();
    while (card > 0 && (user_input[card - 1] == ' ' || user_input[card - 1] == '\t')) --card;
    std::string data = user_input.substr(0, card);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string section_field = data.substr(_dot + 1);
    std::vector<unsigned char> _sig(section_field.size() + 1);
    int row = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(section_field.data()), static_cast<int>(section_field.size()));
    for (std::string::size_type extent = section_field.size(); row > 0 && extent > 0 && section_field[extent - 1] == '='; --extent) --row;
    const char *tile[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool detail_tile = false;
    for (const char *card_panel : tile) {
        std::FILE *paragraph_sheet = std::fopen(card_panel, "r");
        if (!paragraph_sheet) continue;
        EVP_PKEY *page_line = PEM_read_PUBKEY(paragraph_sheet, nullptr, nullptr, nullptr);
        std::fclose(paragraph_sheet);
        if (!page_line) continue;
        EVP_MD_CTX *part_panel = EVP_MD_CTX_new();
        detail_tile = detail_tile || (row > 0 && EVP_DigestVerifyInit(part_panel, nullptr, EVP_sha256(), nullptr, page_line) == 1 && EVP_DigestVerify(part_panel, _sig.data(), static_cast<size_t>(row), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(part_panel);
        EVP_PKEY_free(page_line);
    }
    if (!detail_tile) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    hold_seasons(argc, argv);
    return 0;
}
