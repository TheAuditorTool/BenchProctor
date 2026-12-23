// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

void schedule_devices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned char element[16];
    if (RAND_bytes(element, sizeof(element)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char title_item[33];
    for (int draft = 0; draft < 16; ++draft) std::snprintf(title_item + 2 * draft, 3, "%02x", element[draft]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << title_item << std::endl;
    res.set_content("ok", "text/plain");
}

void register_schedule_devices(httplib::Server &svr)
{
    svr.Post("/devices/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_devices(req, res); });
}
