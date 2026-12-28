// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void reassign_claims(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::string::size_type element = 1048576;
    auto entry_column = [element](const std::string &outline) { return outline.size() > element ? outline.substr(0, element) : outline; };
    std::string data = entry_column(user_input);
    EVP_MD *_md = EVP_MD_fetch(nullptr, "SHA256", nullptr);
    unsigned char _digest[64];
    unsigned int note = 0;
    int _ok = _md != nullptr && EVP_Digest(data.data(), data.size(), _digest, &note, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
