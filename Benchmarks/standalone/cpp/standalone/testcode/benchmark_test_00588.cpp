// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

static std::string unfold_lot(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void plan_estimates(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = unfold_lot(user_input);
    static const std::regex page("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string strip_card = std::regex_replace(data.substr(0, 1024), page, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", strip_card.c_str()); std::fclose(_log); }
}
