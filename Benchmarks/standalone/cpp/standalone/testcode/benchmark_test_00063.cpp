// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/rand.h>
#include <openssl/blowfish.h>

void hold_campaigns(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_kv = std::getenv("APP_ENC_KEY");
    unsigned char _ckey[32] = {0};
    if (_kv) std::strncpy(reinterpret_cast<char *>(_ckey), _kv, sizeof(_ckey) - 1);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    BF_KEY _bf;
    BF_set_key(&_bf, 16, _ckey);
    std::vector<unsigned char> _padded(reinterpret_cast<const unsigned char *>(data.c_str()), reinterpret_cast<const unsigned char *>(data.c_str()) + _clen);
    _padded.insert(_padded.end(), 8 - _padded.size() % 8, static_cast<unsigned char>(8 - _padded.size() % 8));
    unsigned char _cout[520];
    BF_cbc_encrypt(_padded.data(), _cout, static_cast<long>(_padded.size()), &_bf, _civ, BF_ENCRYPT);
}
