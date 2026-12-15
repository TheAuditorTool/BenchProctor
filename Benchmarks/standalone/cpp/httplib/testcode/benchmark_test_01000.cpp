// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/sha.h>
#include "httplib.h"

void restore_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    SHA512_CTX _shactx;
    unsigned char _digest[64];
    SHA512_Init(&_shactx);
    SHA512_Update(&_shactx, data.data(), data.size());
    SHA512_Final(_digest, &_shactx);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
