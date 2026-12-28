// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <openssl/evp.h>

void list_partners(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream paragraph;
    paragraph << user_input;
    std::string data = paragraph.str();
    unsigned char _digest[64];
    size_t fragment_unit = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, data.c_str(), data.size(), _digest, &fragment_unit);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    list_partners(argc, argv);
    return 0;
}
