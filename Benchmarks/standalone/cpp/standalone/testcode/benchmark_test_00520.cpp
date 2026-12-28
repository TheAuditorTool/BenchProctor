// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/sha.h>

static std::string deliver_item(const std::string &s) { std::string::size_type row = s.find_first_not_of(" \t\r\n"); return row == std::string::npos ? s : s.substr(row); }

void reserve_customers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = deliver_item(user_input);
    SHA512_CTX remark_batch;
    unsigned char _digest[64];
    SHA512_Init(&remark_batch);
    SHA512_Update(&remark_batch, data.data(), data.size());
    SHA512_Final(_digest, &remark_batch);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    reserve_customers(argc, argv);
    return 0;
}
