// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <regex>

void reserve_segments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int page = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(page > 0 ? static_cast<std::string::size_type>(page) : 0, '\0');
    if (page > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex remark_piece("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, remark_piece) ? _opt : std::string("default");
    std::cout << "locale: " << _opt_kept << std::endl;
    static const std::regex clause("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, clause)) return;
    std::string record = data;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << record << ",exported" << std::endl;
}
