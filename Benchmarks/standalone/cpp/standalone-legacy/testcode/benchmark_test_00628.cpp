// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void pin_trips(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::regex field("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string portion_page = user_input.size() <= 256 && std::regex_match(user_input, field) ? user_input : std::string("default");
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + portion_page + "\">" + portion_page + "</div>") << std::endl;
}
