// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

struct ContactRecord { const char *name; const char *email; };

void pause_leads(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *_exported = std::getenv("APP_REQUEST_VALUE");
    std::string data = _exported ? _exported : "";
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
}
