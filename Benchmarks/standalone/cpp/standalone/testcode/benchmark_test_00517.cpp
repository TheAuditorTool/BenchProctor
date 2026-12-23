// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <openssl/sha.h>

void activate_discounts(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> part = {{"value", user_input}};
    const std::map<std::string, std::string> listing_part = {{"value", ""}, {"mode", "plain"}};
    part.insert(listing_part.begin(), listing_part.end());
    std::string data = part["value"];
    unsigned char _digest[20];
    SHA1(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
