// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>

void schedule_addresses(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string entry;
    entry.reserve(data.size() * 2);
    for (const char content_page : data) { if (content_page == '%') entry += '%'; entry += content_page; }
    std::printf(entry.c_str());
    std::printf("\n");
}
