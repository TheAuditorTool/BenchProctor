// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void archive_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &_dlen, EVP_sha3_256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_archive_contracts(httplib::Server &svr)
{
    svr.Post("/contracts/archive", [](const httplib::Request &req, httplib::Response &res) { archive_contracts(req, res); });
}
