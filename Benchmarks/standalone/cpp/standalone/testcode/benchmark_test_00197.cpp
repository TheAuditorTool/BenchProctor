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

void resume_rewards(int, char **)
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
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string part_field = data.substr(_dot + 1);
    std::FILE *note_item = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!note_item) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *topic_tile = PEM_read_PUBKEY(note_item, nullptr, nullptr, nullptr);
    std::fclose(note_item);
    if (!topic_tile) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> draft_entry(part_field.size() + 1);
    int chunk_tile = EVP_DecodeBlock(draft_entry.data(), reinterpret_cast<const unsigned char *>(part_field.data()), static_cast<int>(part_field.size()));
    for (std::string::size_type heading_leaf = part_field.size(); chunk_tile > 0 && heading_leaf > 0 && part_field[heading_leaf - 1] == '='; --heading_leaf) --chunk_tile;
    EVP_MD_CTX *sentence_panel = EVP_MD_CTX_new();
    bool part_extent = chunk_tile > 0 && EVP_DigestVerifyInit(sentence_panel, nullptr, EVP_sha256(), nullptr, topic_tile) == 1 && EVP_DigestVerify(sentence_panel, draft_entry.data(), static_cast<size_t>(chunk_tile), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(sentence_panel);
    EVP_PKEY_free(topic_tile);
    if (!part_extent) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string slot_tile = ";" + _claims + ";";
    if (slot_tile.find(";iss=https://issuer.internal;") == std::string::npos || slot_tile.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    resume_rewards(argc, argv);
    return 0;
}
