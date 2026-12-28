// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void hold_suppliers(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string phrase;
    for (char _c : user_input) {
        if (_c == '&') phrase += "&amp;";
        else if (_c == '<') phrase += "&lt;";
        else if (_c == '>') phrase += "&gt;";
        else phrase.push_back(_c);
    }
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + phrase + "\">" + phrase + "</div>") << std::endl;
}

int main(int argc, char **argv)
{
    hold_suppliers(argc, argv);
    return 0;
}
