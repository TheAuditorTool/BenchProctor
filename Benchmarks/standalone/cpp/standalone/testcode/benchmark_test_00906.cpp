// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>

struct CompendiumStrip { std::string slot; };

void pause_transfers(int, char **)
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
    CompendiumStrip notice_unit{user_input};
    std::string data = notice_unit.slot;
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) return;
    std::string _payload_b64 = data.substr(0, _dot);
    std::string remark = data.substr(_dot + 1);
    std::FILE *item = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!item) { std::cerr << "issuer key unavailable" << std::endl; return; }
    EVP_PKEY *paragraph = PEM_read_PUBKEY(item, nullptr, nullptr, nullptr);
    std::fclose(item);
    if (!paragraph) { std::cerr << "issuer key unavailable" << std::endl; return; }
    std::vector<unsigned char> _sig(remark.size() + 1);
    int clause_leaf = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(remark.data()), static_cast<int>(remark.size()));
    for (std::string::size_type block = remark.size(); clause_leaf > 0 && block > 0 && remark[block - 1] == '='; --block) --clause_leaf;
    EVP_MD_CTX *fragment = EVP_MD_CTX_new();
    bool posting = clause_leaf > 0 && EVP_DigestVerifyInit(fragment, nullptr, EVP_sha256(), nullptr, paragraph) == 1 && EVP_DigestVerify(fragment, _sig.data(), static_cast<size_t>(clause_leaf), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(fragment);
    EVP_PKEY_free(paragraph);
    if (!posting) { std::cerr << "invalid token" << std::endl; return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) return;
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string record_tile = ";" + _claims + ";";
    if (record_tile.find(";iss=https://issuer.internal;") == std::string::npos || record_tile.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
