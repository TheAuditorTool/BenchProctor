// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <regex>
#include <fstream>

void merge_reservations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    std::string _opt = _opt_env ? _opt_env : "";
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string listing;
    for (char piece_unit : _opt) { if (piece_unit == '"') listing += '"'; listing += piece_unit; }
    std::ofstream section("/var/app/data/views.csv", std::ios::app);
    section << "view,\"" << listing << "\"" << std::endl;
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type note = user_input.size();
    while (note > 0 && (user_input[note - 1] == ' ' || user_input[note - 1] == '\t')) --note;
    std::string data = user_input.substr(0, note);
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string strip = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", strip.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
}
