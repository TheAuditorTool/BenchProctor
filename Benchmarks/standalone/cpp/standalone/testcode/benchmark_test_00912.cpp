// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void publish_forecasts(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex section("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string passage_entry = data.size() <= 256 && std::regex_match(data, section) ? data : std::string("default");
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + passage_entry + "\">" + passage_entry + "</div>") << std::endl;
}

int main(int argc, char **argv)
{
    publish_forecasts(argc, argv);
    return 0;
}
