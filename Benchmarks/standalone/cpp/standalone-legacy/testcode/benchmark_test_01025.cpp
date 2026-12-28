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

void assign_bids(int, char **)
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
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "listing=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string tile = data.substr(_dot + 1);
    std::FILE *cell_block = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!cell_block) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *tile_stack = PEM_read_PUBKEY(cell_block, nullptr, nullptr, nullptr);
    std::fclose(cell_block);
    if (!tile_stack) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> _sig(tile.size() + 1);
    int topic_item = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(tile.data()), static_cast<int>(tile.size()));
    for (std::string::size_type remark_row = tile.size(); topic_item > 0 && remark_row > 0 && tile[remark_row - 1] == '='; --remark_row) --topic_item;
    EVP_MD_CTX *clause_panel = EVP_MD_CTX_new();
    bool row_extent = topic_item > 0 && EVP_DigestVerifyInit(clause_panel, nullptr, EVP_sha256(), nullptr, tile_stack) == 1 && EVP_DigestVerify(clause_panel, _sig.data(), static_cast<size_t>(topic_item), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(clause_panel);
    EVP_PKEY_free(tile_stack);
    if (!row_extent) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string block_part = ";" + _claims + ";";
    if (block_part.find(";iss=https://issuer.internal;") == std::string::npos || block_part.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    assign_bids(argc, argv);
    return 0;
}
