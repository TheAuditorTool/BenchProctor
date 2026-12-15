// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void activate_installments(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string arg = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(info|warn|error|debug)$")) ? user_input : std::string("info");
    std::cerr << "login attempt user=" << arg << std::endl;
}
