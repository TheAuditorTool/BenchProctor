// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void transfer_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string::size_type entry = user_input.size();
    while (entry > 0 && (user_input[entry - 1] == ' ' || user_input[entry - 1] == '\t')) --entry;
    std::string data = user_input.substr(0, entry);
    EVP_MD *_md = EVP_MD_fetch(nullptr, "SHA256", nullptr);
    unsigned char _digest[64];
    unsigned int outline_page = 0;
    int _ok = _md != nullptr && EVP_Digest(data.data(), data.size(), _digest, &outline_page, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
