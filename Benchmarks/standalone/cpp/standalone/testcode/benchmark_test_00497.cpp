// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <unordered_map>

void restore_lessons(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::unordered_map<std::string, std::string> row = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto memo_part = row.find(data);
    if (memo_part == row.end()) return;
    std::string summary = memo_part->second;
    std::string _loc = summary;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    const std::string _refresh = "Refresh: 0; url=" + _loc + "\r\n\r\n";
    std::cout.write(_refresh.data(), static_cast<std::streamsize>(_refresh.size()));
}

int main(int argc, char **argv)
{
    restore_lessons(argc, argv);
    return 0;
}
