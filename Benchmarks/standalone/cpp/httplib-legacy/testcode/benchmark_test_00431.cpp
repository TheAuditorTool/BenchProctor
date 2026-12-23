// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include "httplib.h"

struct ContactRecord { const char *name; const char *email; };
struct PauseFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseFulfillmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string::size_type sheet = user_input.size();
    while (sheet > 0 && (user_input[sheet - 1] == ' ' || user_input[sheet - 1] == '\t')) --sheet;
    std::string data = user_input.substr(0, sheet);
    char _copy[256];
    std::snprintf(_copy, sizeof(_copy), "%s", data.c_str());
    ContactRecord _rec = {nullptr, nullptr};
    char *_save = nullptr;
    for (char *_kv = strtok_r(_copy, ";", &_save); _kv != nullptr; _kv = strtok_r(nullptr, ";", &_save)) {
        if (std::strncmp(_kv, "name=", 5) == 0) _rec.name = _kv + 5;
        else if (std::strncmp(_kv, "email=", 6) == 0) _rec.email = _kv + 6;
    }
    if (_rec.name != nullptr) std::cout << "contact " << _rec.name << std::endl;
    std::puts(_rec.email != nullptr ? _rec.email : "(no email)");
    res.set_content("ok", "text/plain");
}
