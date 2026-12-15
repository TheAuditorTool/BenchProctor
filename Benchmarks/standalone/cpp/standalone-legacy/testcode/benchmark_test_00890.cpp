// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void detail_enrollments(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    EVP_MD *_md = EVP_MD_fetch(nullptr, "SHA256", nullptr);
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    int _ok = _md != nullptr && EVP_Digest(user_input.data(), user_input.size(), _digest, &_dlen, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
