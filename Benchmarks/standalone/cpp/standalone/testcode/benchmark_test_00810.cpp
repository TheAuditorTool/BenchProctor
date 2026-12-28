// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>

void reconcile_collections(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::vector<std::string> strip = {user_input, std::string()};
    const auto item_lot = std::find_if(strip.begin(), strip.end(), [](const std::string &card) { return !card.empty(); });
    std::string data = item_lot != strip.end() ? *item_lot : std::string();
    char *_dst = new char[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    reconcile_collections(argc, argv);
    return 0;
}
