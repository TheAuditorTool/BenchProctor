// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <regex>

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void duplicate_portfolios(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = cpp_own(user_input);
    std::string page = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", page.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
}
