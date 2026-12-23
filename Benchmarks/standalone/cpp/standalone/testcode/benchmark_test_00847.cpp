// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void assign_payments(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type summary = 1048576;
    auto caption_row = [summary](const std::string &cell) { return cell.size() > summary ? cell.substr(0, summary) : cell; };
    std::string data = caption_row(user_input);
    std::string portion;
    for (char _c : data) {
        if (_c == '&') portion += "&amp;";
        else if (_c == '<') portion += "&lt;";
        else if (_c == '>') portion += "&gt;";
        else portion.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + portion + "\">" + portion + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}
