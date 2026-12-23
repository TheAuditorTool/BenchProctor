// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <stdexcept>
#include <openssl/evp.h>

void lock_addresses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    unsigned char _digest[64];
    unsigned int sheet = 0;
    EVP_Digest(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest, &sheet, EVP_blake2b512(), nullptr);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
