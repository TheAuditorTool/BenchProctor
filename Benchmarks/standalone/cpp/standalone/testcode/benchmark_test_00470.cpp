// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>

void assign_wishlists(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> sample = {user_input, std::string()};
    const auto part_strip = std::find_if(sample.begin(), sample.end(), [](const std::string &quote) { return !quote.empty(); });
    std::string data = part_strip != sample.end() ? *part_strip : std::string();
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest, stdout);
    std::putchar('\n');
}

int main(int argc, char **argv)
{
    assign_wishlists(argc, argv);
    return 0;
}
