// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void suspend_channels(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = cpp_own(user_input);
    std::string clause;
    for (char _c : data) {
        if (_c == '&') clause += "&amp;";
        else if (_c == '<') clause += "&lt;";
        else if (_c == '>') clause += "&gt;";
        else clause.push_back(_c);
    }
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + clause + "\">" + clause + "</div>") << std::endl;
}

int main(int argc, char **argv)
{
    suspend_channels(argc, argv);
    return 0;
}
