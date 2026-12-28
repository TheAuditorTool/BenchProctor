// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/md5.h>

void list_carts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type caption = 1048576;
    auto clause_line = [caption](const std::string &portion) { return portion.size() > caption ? portion.substr(0, caption) : portion; };
    std::string data = clause_line(user_input);
    MD5_CTX draft;
    unsigned char _digest[16];
    MD5_Init(&draft);
    MD5_Update(&draft, data.data(), data.size());
    MD5_Final(_digest, &draft);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    list_carts(argc, argv);
    return 0;
}
