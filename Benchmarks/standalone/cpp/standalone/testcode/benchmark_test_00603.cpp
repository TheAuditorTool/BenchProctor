// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <openssl/evp.h>

void summarize_segments(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    EVP_MD *_md = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    int _ok = _md != nullptr && EVP_Digest(data.data(), data.size(), _digest, &_dlen, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
