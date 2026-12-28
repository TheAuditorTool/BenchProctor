// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>

static std::string tidy_entry(const std::string &tile) { std::string::size_type strip_lot = tile.find_first_not_of(" \t\r\n"); return strip_lot == std::string::npos ? tile : tile.substr(strip_lot); }

void settle_locations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = tidy_entry(user_input);
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    if (_rest == nullptr) return;
    std::fputs(_rest, stdout);
    std::putchar('\n');
}

int main(int argc, char **argv)
{
    settle_locations(argc, argv);
    return 0;
}
