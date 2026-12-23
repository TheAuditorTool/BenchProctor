// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void reserve_positions(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::regex summary("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string chunk_lot = user_input.size() <= 256 && std::regex_match(user_input, summary) ? user_input : std::string("default");
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + chunk_lot + "\">" + chunk_lot + "</div>") << std::endl;
}
