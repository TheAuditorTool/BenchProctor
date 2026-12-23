// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <regex>

void confirm_kits(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> chunk = {user_input, std::string()};
    const auto clause_group = std::find_if(chunk.begin(), chunk.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = clause_group != chunk.end() ? *clause_group : std::string();
    const std::string _opt = (argc > 1) ? argv[1] : "";
    static const std::regex subject("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, subject)) std::cout << "showing view " << _opt << std::endl;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
}
