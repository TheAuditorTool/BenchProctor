// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

struct ContactRecord { const char *name; const char *email; };

void archive_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    char _copy[256];
    std::snprintf(_copy, sizeof(_copy), "%s", user_input.c_str());
    ContactRecord _rec = {nullptr, nullptr};
    char *_save = nullptr;
    for (char *_kv = strtok_r(_copy, ";", &_save); _kv != nullptr; _kv = strtok_r(nullptr, ";", &_save)) {
        if (std::strncmp(_kv, "name=", 5) == 0) _rec.name = _kv + 5;
        else if (std::strncmp(_kv, "email=", 6) == 0) _rec.email = _kv + 6;
    }
    if (_rec.name != nullptr) std::cout << "contact " << _rec.name << std::endl;
    if (_rec.email != nullptr) std::puts(_rec.email);
    res.set_content("ok", "text/plain");
}

void register_archive_partners(httplib::Server &svr)
{
    svr.Post("/partners/archive", [](const httplib::Request &req, httplib::Response &res) { archive_partners(req, res); });
}
