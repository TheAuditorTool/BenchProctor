// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <fstream>

static std::string condense_sheet(const std::string &section_sheet) { std::string::size_type _b = section_sheet.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? section_sheet : section_sheet.substr(_b); }

void pin_rewards(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    std::string _opt = _opt_env ? _opt_env : "";
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string title;
    for (char posting : _opt) { if (posting == '"') title += '"'; title += posting; }
    std::ofstream draft("/var/app/data/formats.csv", std::ios::app);
    draft << "format,\"" << title << "\"" << std::endl;
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = condense_sheet(user_input);
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", data.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    pin_rewards(argc, argv);
    return 0;
}
