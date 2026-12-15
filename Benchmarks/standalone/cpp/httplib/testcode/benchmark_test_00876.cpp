// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void approve_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    EVP_MD *_md = EVP_MD_fetch(nullptr, "SHA3-256", nullptr);
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    int _ok = _md != nullptr && EVP_Digest(user_input.data(), user_input.size(), _digest, &_dlen, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
