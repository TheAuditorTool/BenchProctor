// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct JournalRecord { std::string fragment; };
struct SettleRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleRentalsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    JournalRecord block_page{user_input};
    std::string data = block_page.fragment;
    EVP_MD *_md = EVP_MD_fetch(nullptr, "SHA3-256", nullptr);
    unsigned char _digest[64];
    unsigned int block = 0;
    int _ok = _md != nullptr && EVP_Digest(data.data(), data.size(), _digest, &block, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
