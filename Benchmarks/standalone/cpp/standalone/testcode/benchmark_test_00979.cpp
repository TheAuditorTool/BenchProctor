// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <regex>

void assign_carriers(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    static const std::regex piece("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, piece) ? _opt : std::string("default");
    std::clog << "sort order: " << _opt_kept << std::endl;
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}
