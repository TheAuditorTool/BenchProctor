// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void suspend_campaigns(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type summary = 1048576;
    auto outline_piece = [summary](const std::string &part) { return part.size() > summary ? part.substr(0, summary) : part; };
    std::string data = outline_piece(user_input);
    static const std::regex cell("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string record = data.size() <= 256 && std::regex_match(data, cell) ? data : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + record + "\">" + record + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}
