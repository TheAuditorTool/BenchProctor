// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <stdexcept>

void detail_events(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    char _msg[256];
    static const char *const chunk[] = { "Notice: %s", "Hinweis: %s" };
    const char *record_block = std::getenv("APP_LOCALE");
    const char *portion = chunk[record_block != nullptr && std::strncmp(record_block, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), portion, data.c_str());
    std::puts(_msg);
}
