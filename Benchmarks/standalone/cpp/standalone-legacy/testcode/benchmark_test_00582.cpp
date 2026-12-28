// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <functional>
#include <regex>

void extend_listings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto fragment = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = fragment(user_input);
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex paragraph_strip("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, paragraph_strip)) std::cout << "operator: " << _opt << std::endl;
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", data.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    extend_listings(argc, argv);
    return 0;
}
