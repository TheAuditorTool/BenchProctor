// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void plan_dispatches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned char _digest[64];
    unsigned int panel = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &panel, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_plan_dispatches(httplib::Server &svr)
{
    svr.Post("/dispatches/plan", [](const httplib::Request &req, httplib::Response &res) { plan_dispatches(req, res); });
}
