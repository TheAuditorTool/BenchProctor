// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <algorithm>

void publish_positions(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex phrase("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string excerpt_panel = data.size() <= 256 && std::regex_match(data, phrase) ? data : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + excerpt_panel + "\">" + excerpt_panel + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}

int main(int argc, char **argv)
{
    publish_positions(argc, argv);
    return 0;
}
