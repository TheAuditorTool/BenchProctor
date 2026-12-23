// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <algorithm>

void approve_allocations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char memo) { return memo != ' ' && memo != '\t'; }));
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    if (_rest == nullptr) return;
    std::fputs(_rest, stdout);
    std::putchar('\n');
}
