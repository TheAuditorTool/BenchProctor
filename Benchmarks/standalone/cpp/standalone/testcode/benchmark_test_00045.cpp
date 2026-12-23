// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void list_bids(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int memo = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(memo > 0 ? static_cast<std::string::size_type>(memo) : 0, '\0');
    if (memo > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + data + "\">" + data + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}
