// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

void pause_rosters(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string quote;
    for (char _c : data) {
        if (_c == '&') quote += "&amp;";
        else if (_c == '<') quote += "&lt;";
        else if (_c == '>') quote += "&gt;";
        else quote.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + quote + "\">" + quote + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}

int main(int argc, char **argv)
{
    pause_rosters(argc, argv);
    return 0;
}
