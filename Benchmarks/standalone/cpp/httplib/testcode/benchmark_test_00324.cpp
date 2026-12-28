// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

struct ContactRecord { const char *name; const char *email; };

void summarize_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type clause = 1048576;
    auto chunk_panel = [clause](const std::string &block) { return block.size() > clause ? block.substr(0, clause) : block; };
    std::string data = chunk_panel(user_input);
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

void register_summarize_units(httplib::Server &svr)
{
    svr.Post("/units/summarize", [](const httplib::Request &req, httplib::Response &res) { summarize_units(req, res); });
}
