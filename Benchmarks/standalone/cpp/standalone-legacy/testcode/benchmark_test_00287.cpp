// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void cancel_credits(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type sheet = 1048576;
    auto panel_tile = [sheet](const std::string &note) { return note.size() > sheet ? note.substr(0, sheet) : note; };
    std::string data = panel_tile(user_input);
    unsigned char _digest[32];
    unsigned int excerpt = 0;
    EVP_Digest(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest, &excerpt, EVP_sha3_256(), nullptr);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
