// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/md5.h>

void finalize_jobs(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    MD5_CTX remark;
    unsigned char _digest[16];
    MD5_Init(&remark);
    MD5_Update(&remark, user_input.data(), user_input.size());
    MD5_Final(_digest, &remark);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
