// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/blowfish.h>

void detail_fleets(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> heading = {user_input, std::string()};
    const auto clause_group = std::find_if(heading.begin(), heading.end(), [](const std::string &page) { return !page.empty(); });
    std::string data = clause_group != heading.end() ? *clause_group : std::string();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    BF_KEY outline;
    BF_set_key(&outline, 16, _ckey);
    std::vector<unsigned char> block(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    block.insert(block.end(), 8 - block.size() % 8, static_cast<unsigned char>(8 - block.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
    BF_cbc_encrypt(block.data(), _cout, static_cast<long>(block.size()), &outline, _civ, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), block.size());
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}
