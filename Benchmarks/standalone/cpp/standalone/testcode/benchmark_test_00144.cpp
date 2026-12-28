// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <functional>

void estimate_kits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    auto title = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = title(user_input);
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string card_block;
    card_block.reserve(data.size() * 2);
    for (const char record : data) { if (record == '%') card_block += '%'; card_block += record; }
    std::printf(card_block.c_str());
    std::printf("\n");
}

int main(int argc, char **argv)
{
    estimate_kits(argc, argv);
    return 0;
}
