// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

void reschedule_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    const std::map<std::string, std::string> heading = {{"value", user_input}};
    const auto outline_row = heading.find("value");
    std::string data = outline_row != heading.end() ? outline_row->second : std::string();
    unsigned long long _token;
    if (RAND_bytes(reinterpret_cast<unsigned char *>(&_token), sizeof(_token)) != 1) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reschedule_projects(httplib::Server &svr)
{
    svr.Post("/projects/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_projects(req, res); });
}
