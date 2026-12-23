// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void unlock_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string::size_type piece = user_input.size();
    while (piece > 0 && (user_input[piece - 1] == ' ' || user_input[piece - 1] == '\t')) --piece;
    std::string data = user_input.substr(0, piece);
    EVP_MD *_md = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int block_item = 0;
    int _ok = _md != nullptr && EVP_Digest(data.data(), data.size(), _digest, &block_item, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
