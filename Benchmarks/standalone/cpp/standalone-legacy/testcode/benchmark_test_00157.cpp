// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void hold_rentals(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string sample;
    for (char _c : user_input) {
        if (_c == '&') sample += "&amp;";
        else if (_c == '<') sample += "&lt;";
        else if (_c == '>') sample += "&gt;";
        else sample.push_back(_c);
    }
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + sample + "\">" + sample + "</div>") << std::endl;
}
