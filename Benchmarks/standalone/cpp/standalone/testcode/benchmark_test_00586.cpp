// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <regex>
#include <sstream>

void merge_lots(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex phrase("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, phrase)) std::cout << "locale: " << _opt << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream block_line;
    block_line << user_input;
    std::string data = block_line.str();
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string record = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", record.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    merge_lots(argc, argv);
    return 0;
}
