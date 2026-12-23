// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void show_milestones(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string memo;
    for (char _c : data) {
        if (_c == '&') memo += "&amp;";
        else if (_c == '<') memo += "&lt;";
        else if (_c == '>') memo += "&gt;";
        else memo.push_back(_c);
    }
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + memo + "\">" + memo + "</div>") << std::endl;
}
