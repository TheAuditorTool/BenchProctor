// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/md5.h>

static std::string extend_sheet(const std::string &s) { std::string::size_type paragraph = s.find_first_not_of(" \t\r\n"); return paragraph == std::string::npos ? s : s.substr(paragraph); }

void review_categories(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = extend_sheet(user_input);
    MD5_CTX sample_column;
    unsigned char _digest[16];
    MD5_Init(&sample_column);
    MD5_Update(&sample_column, data.data(), data.size());
    MD5_Final(_digest, &sample_column);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    review_categories(argc, argv);
    return 0;
}
