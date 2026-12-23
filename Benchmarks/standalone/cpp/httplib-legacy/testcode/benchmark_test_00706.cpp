// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct BookletColumn { std::string cell; };

void split_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    BookletColumn segment_unit{user_input};
    std::string data = segment_unit.cell;
    EVP_MD *_md = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int fragment = 0;
    int _ok = _md != nullptr && EVP_Digest(data.data(), data.size(), _digest, &fragment, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
