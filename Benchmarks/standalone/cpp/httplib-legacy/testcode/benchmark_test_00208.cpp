// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

void duplicate_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::map<std::string, std::string> heading = {{"value", user_input}};
    const std::map<std::string, std::string> listing_row = {{"value", ""}, {"mode", "plain"}};
    heading.insert(listing_row.begin(), listing_row.end());
    std::string data = heading["value"];
    unsigned long long _token;
    if (RAND_bytes(reinterpret_cast<unsigned char *>(&_token), sizeof(_token)) != 1) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_duplicate_carriers(httplib::Server &svr)
{
    svr.Post("/carriers/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_carriers(req, res); });
}
