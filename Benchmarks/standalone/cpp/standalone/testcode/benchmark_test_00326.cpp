// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <functional>
#include <cctype>

void plan_pledges(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    auto outline = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = outline(user_input);
    srand48(static_cast<long>(std::time(nullptr)));
    long strip_card = static_cast<long>(drand48() * 1000000.0);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << strip_card << std::endl;
}
