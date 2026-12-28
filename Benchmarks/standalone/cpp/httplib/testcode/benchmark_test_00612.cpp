// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void price_assets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    data.reserve(user_input.size());
    for (char sentence : user_input) { if (sentence == '\0') break; data.push_back(sentence); }
    static const std::regex draft_extent("^[a-zA-Z0-9_.%]+$");
    std::string chunk = data.size() <= 256 && std::regex_match(data, draft_extent) ? data : std::string("default");
    std::string _script = std::string("getent hosts -- ") + chunk + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}

void register_price_assets(httplib::Server &svr)
{
    svr.Post("/assets/price", [](const httplib::Request &req, httplib::Response &res) { price_assets(req, res); });
}
