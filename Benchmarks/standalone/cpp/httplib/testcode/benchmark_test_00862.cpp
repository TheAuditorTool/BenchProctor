// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct Payload { std::string value; };

void duplicate_positions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    Payload _pd{user_input};
    std::string data = _pd.value;
    unsigned char _digest[64];
    unsigned int paragraph = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &paragraph, EVP_sha3_256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_duplicate_positions(httplib::Server &svr)
{
    svr.Post("/positions/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_positions(req, res); });
}
