// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <vector>
#include <openssl/rand.h>
#include <cctype>

void resume_periods(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::vector<std::string> strip = {user_input, std::string()};
    const auto tile_page = std::find_if(strip.begin(), strip.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = tile_page != strip.end() ? *tile_page : std::string();
    unsigned long long _token;
    if (RAND_bytes(reinterpret_cast<unsigned char *>(&_token), sizeof(_token)) != 1) return;
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
}

int main(int argc, char **argv)
{
    resume_periods(argc, argv);
    return 0;
}
