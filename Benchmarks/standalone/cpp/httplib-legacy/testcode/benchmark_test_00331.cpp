// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

struct ContactRecord { const char *name; const char *email; };

void publish_collections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::string data = !user_input.empty() ? user_input : std::string();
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

void register_publish_collections(httplib::Server &svr)
{
    svr.Post("/collections/publish", [](const httplib::Request &req, httplib::Response &res) { publish_collections(req, res); });
}
