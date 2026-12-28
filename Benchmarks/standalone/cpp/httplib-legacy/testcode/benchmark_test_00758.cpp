// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct ContactRecord { const char *name; const char *email; };

void estimate_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> phrase = {user_input, std::string()};
    const auto passage_leaf = std::find_if(phrase.begin(), phrase.end(), [](const std::string &heading) { return !heading.empty(); });
    std::string data = passage_leaf != phrase.end() ? *passage_leaf : std::string();
    char _copy[256];
    std::snprintf(_copy, sizeof(_copy), "%s", data.c_str());
    ContactRecord _rec = {nullptr, nullptr};
    char *_save = nullptr;
    for (char *_kv = strtok_r(_copy, ";", &_save); _kv != nullptr; _kv = strtok_r(nullptr, ";", &_save)) {
        if (std::strncmp(_kv, "name=", 5) == 0) _rec.name = _kv + 5;
        else if (std::strncmp(_kv, "email=", 6) == 0) _rec.email = _kv + 6;
    }
    if (_rec.name != nullptr) std::cout << "contact " << _rec.name << std::endl;
    std::puts(_rec.email);
    res.set_content("ok", "text/plain");
}

void register_estimate_prices(httplib::Server &svr)
{
    svr.Post("/prices/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_prices(req, res); });
}
