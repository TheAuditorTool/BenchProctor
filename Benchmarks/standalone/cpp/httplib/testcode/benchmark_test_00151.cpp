// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/sha.h>
#include "httplib.h"

void approve_rewards(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned char _digest[20];
    SHA1(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_approve_rewards(httplib::Server &svr)
{
    svr.Post("/rewards/approve/(.+)", [](const httplib::Request &req, httplib::Response &res) { approve_rewards(req, res); });
}
