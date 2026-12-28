// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/md5.h>

void reconcile_projects(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char record : user_input) { if (record == '\0') break; data.push_back(record); }
    MD5_CTX strip_row;
    unsigned char _digest[16];
    MD5_Init(&strip_row);
    MD5_Update(&strip_row, data.data(), data.size());
    MD5_Final(_digest, &strip_row);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    reconcile_projects(argc, argv);
    return 0;
}
