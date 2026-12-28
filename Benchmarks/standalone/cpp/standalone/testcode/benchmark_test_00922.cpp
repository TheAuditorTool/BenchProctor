// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

struct ContactRecord { const char *name; const char *email; };

void rank_deliveries(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int element = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(element > 0 ? static_cast<std::string::size_type>(element) : 0, '\0');
    if (element > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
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

int main(int argc, char **argv)
{
    rank_deliveries(argc, argv);
    return 0;
}
