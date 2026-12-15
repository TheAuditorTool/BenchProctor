// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void reserve_campaigns(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _attr;
    for (char _c : data) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    std::puts((std::string("Content-Type: text/html\r\n\r\n") + std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">").c_str());
}
