// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void finalize_subscriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::string::size_type sheet = 1048576;
    auto segment_line = [sheet](const std::string &quote) { return quote.size() > sheet ? quote.substr(0, sheet) : quote; };
    std::string data = segment_line(user_input);
    char _dst[16];
    size_t block = data.size();
    std::memcpy(_dst, data.c_str(), block + 1);
    std::cout << _dst << std::endl;
}
