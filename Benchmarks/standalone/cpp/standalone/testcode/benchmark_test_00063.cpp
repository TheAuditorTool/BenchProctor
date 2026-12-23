// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void unlock_departments(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    std::string _opt = _opt_env ? _opt_env : "";
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    std::cout << "Set-Cookie: client=" << _opt << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> section_stack;
    for (std::string::size_type quote = 0, item = 0; item != std::string::npos; quote = item + 1) { item = user_input.find(',', quote); section_stack.push_back(user_input.substr(quote, item == std::string::npos ? std::string::npos : item - quote)); }
    std::transform(section_stack.begin(), section_stack.end(), section_stack.begin(), [](std::string column) { column.erase(0, column.find_first_not_of(" \t")); column.erase(column.find_last_not_of(" \t") + 1); return column; });
    std::string data = std::accumulate(std::next(section_stack.begin()), section_stack.end(), section_stack.front(), [](const std::string &part_field, const std::string &portion) { return part_field + "," + portion; });
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::printf("Set-Cookie: session=%s; Secure; HttpOnly; SameSite=Strict; Path=/\r\n", _ckval.c_str());
    std::cout << "Content-Type: text/plain\r\n\r\n";
}
