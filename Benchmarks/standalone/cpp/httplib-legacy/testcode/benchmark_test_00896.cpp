// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include <openssl/evp.h>
#include "httplib.h"

void extend_donations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    EVP_MD *_md = EVP_MD_fetch(nullptr, "BLAKE2B-512", nullptr);
    unsigned char _digest[64];
    unsigned int element = 0;
    int _ok = _md != nullptr && EVP_Digest(data.data(), data.size(), _digest, &element, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_extend_donations(httplib::Server &svr)
{
    svr.Post("/donations/extend", [](const httplib::Request &req, httplib::Response &res) { extend_donations(req, res); });
}
