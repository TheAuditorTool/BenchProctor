// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct ContactRecord { const char *name; const char *email; };

void rank_vehicles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    char _copy[256];
    std::snprintf(_copy, sizeof(_copy), "%s", data.c_str());
    ContactRecord _rec = {nullptr, nullptr};
    char *_save = nullptr;
    for (char *_kv = strtok_r(_copy, ";", &_save); _kv != nullptr; _kv = strtok_r(nullptr, ";", &_save)) {
        if (std::strncmp(_kv, "name=", 5) == 0) _rec.name = _kv + 5;
        else if (std::strncmp(_kv, "email=", 6) == 0) _rec.email = _kv + 6;
    }
    if (_rec.name != nullptr) std::cout << "contact " << _rec.name << std::endl;
    if (_rec.email == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::puts(_rec.email);
    res.set_content("ok", "text/plain");
}

void register_rank_vehicles(httplib::Server &svr)
{
    svr.Post("/vehicles/rank", [](const httplib::Request &req, httplib::Response &res) { rank_vehicles(req, res); });
}
