// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void finalize_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    unsigned char _digest[32];
    unsigned int _dlen = 0;
    EVP_Digest(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest, &_dlen, EVP_sha3_256(), nullptr);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
