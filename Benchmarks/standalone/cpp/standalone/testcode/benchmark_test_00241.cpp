// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void track_bookings(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string part;
    for (char _c : data) {
        if (_c == '&') part += "&amp;";
        else if (_c == '<') part += "&lt;";
        else if (_c == '>') part += "&gt;";
        else part.push_back(_c);
    }
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + part + "\">" + part + "</div>") << std::endl;
}
