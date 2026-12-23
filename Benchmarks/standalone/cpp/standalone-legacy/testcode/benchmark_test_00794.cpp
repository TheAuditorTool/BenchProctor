// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void activate_benefits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex summary("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, summary)) return;
    std::string sheet_extent = data;
    std::cout.flush();
    std::string part = std::string("grep -- ") + sheet_extent + " /var/log/app.log";
    FILE *_p = popen(part.c_str(), "r");
    if (_p) pclose(_p);
}
