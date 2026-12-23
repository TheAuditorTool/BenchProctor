// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void split_surveys(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string part = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string memo_item = std::string("grep -- ") + part + " /var/log/app.log";
    FILE *_p = popen(memo_item.c_str(), "r");
    if (_p) pclose(_p);
}
