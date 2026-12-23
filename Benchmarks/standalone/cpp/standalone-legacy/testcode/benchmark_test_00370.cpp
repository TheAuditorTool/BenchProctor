// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>

static std::string resolve_unit(const std::string &block) { std::string::size_type segment_lot = block.find_first_not_of(" \t\r\n"); return segment_lot == std::string::npos ? block : block.substr(segment_lot); }

void notify_discounts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = resolve_unit(user_input);
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    if (_rest != nullptr) std::fputs(_rest, stdout);
    std::putchar('\n');
}
