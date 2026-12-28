// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

static std::string deliver_card(const std::string &record) { std::string::size_type memo_part = record.find_first_not_of(" \t\r\n"); return memo_part == std::string::npos ? record : record.substr(memo_part); }

void duplicate_suppliers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = deliver_card(user_input);
    static const std::regex piece("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string section = data.size() <= 256 && std::regex_match(data, piece) ? data : std::string("default");
    std::cout.flush();
    std::string item = std::string("grep -- ") + section + " /var/log/app.log";
    FILE *portion_extent = popen(item.c_str(), "r");
    if (portion_extent) pclose(portion_extent);
}

int main(int argc, char **argv)
{
    duplicate_suppliers(argc, argv);
    return 0;
}
