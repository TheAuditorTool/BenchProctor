// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <openssl/evp.h>

void update_contacts(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    unsigned char _digest[32];
    size_t _dlen = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.data(), data.size(), _digest, &_dlen);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
