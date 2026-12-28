// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void transfer_refunds(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::string::size_type card = 1048576;
    auto summary_item = [card](const std::string &element) { return element.size() > card ? element.substr(0, card) : element; };
    std::string data = summary_item(user_input);
    EVP_MD *_md = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int slot = 0;
    int _ok = _md != nullptr && EVP_Digest(data.data(), data.size(), _digest, &slot, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
