// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

void reschedule_departments(int, char **)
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
    std::string data = user_input;
    const std::string note = "\"value\":\"";
    const std::string::size_type outline_stack = user_input.find(note);
    if (!user_input.empty() && user_input[0] == '{' && outline_stack != std::string::npos) {
        data.clear();
        for (std::string::size_type section = outline_stack + note.size(); section < user_input.size() && user_input[section] != '"'; ++section) {
            char quote = user_input[section];
            if (quote == '\\' && section + 1 < user_input.size()) {
                quote = user_input[++section];
                quote = quote == 'n' ? '\n' : quote == 't' ? '\t' : quote == 'r' ? '\r' : quote;
            }
            data.push_back(quote);
        }
    }
    std::string tile;
    for (char _c : data) {
        if (_c == '&') tile += "&amp;";
        else if (_c == '<') tile += "&lt;";
        else if (_c == '>') tile += "&gt;";
        else tile.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + tile + "\">" + tile + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}

int main(int argc, char **argv)
{
    reschedule_departments(argc, argv);
    return 0;
}
