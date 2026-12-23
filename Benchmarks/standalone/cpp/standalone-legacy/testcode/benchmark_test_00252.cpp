// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <openssl/md5.h>

void list_bids(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char note) { return note != ' ' && note != '\t'; }));
    MD5_CTX title_column;
    unsigned char _digest[16];
    MD5_Init(&title_column);
    MD5_Update(&title_column, data.data(), data.size());
    MD5_Final(_digest, &title_column);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
