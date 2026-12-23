// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <openssl/sha.h>

void reopen_payouts(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> part = {{"value", user_input}};
    const std::map<std::string, std::string> slot_slip = {{"value", ""}, {"mode", "plain"}};
    part.insert(slot_slip.begin(), slot_slip.end());
    std::string data = part["value"];
    unsigned char _digest[64];
    SHA512(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
