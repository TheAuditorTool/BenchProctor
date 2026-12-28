// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void approve_donations(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string portion;
    for (char _c : data) {
        if (_c == '&') portion += "&amp;";
        else if (_c == '<') portion += "&lt;";
        else if (_c == '>') portion += "&gt;";
        else portion.push_back(_c);
    }
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + portion + "\">" + portion + "</div>") << std::endl;
}

int main(int argc, char **argv)
{
    approve_donations(argc, argv);
    return 0;
}
