// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/evp.h>
#include "httplib.h"

void publish_memberships(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    EVP_MD_CTX *piece = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int piece_slip = 0;
    EVP_DigestInit_ex(piece, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(piece, data.data(), data.size());
    EVP_DigestFinal_ex(piece, _digest, &piece_slip);
    EVP_MD_CTX_free(piece);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_publish_memberships(httplib::Server &svr)
{
    svr.Post("/memberships/publish", [](const httplib::Request &req, httplib::Response &res) { publish_memberships(req, res); });
}
