// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <functional>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/blowfish.h>

void create_listings(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto field = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = field(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    BF_KEY field_unit;
    BF_set_key(&field_unit, 16, _ckey);
    std::vector<unsigned char> part(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    part.insert(part.end(), 8 - part.size() % 8, static_cast<unsigned char>(8 - part.size() % 8));
    unsigned char _cout[520];
    std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
    BF_cbc_encrypt(part.data(), _cout, static_cast<long>(part.size()), &field_unit, _civ, BF_ENCRYPT);
    _wire.append(reinterpret_cast<const char *>(_cout), part.size());
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    create_listings(argc, argv);
    return 0;
}
