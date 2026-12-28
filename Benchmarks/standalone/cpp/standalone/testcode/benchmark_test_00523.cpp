// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

void split_packages(int, char **)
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
    std::string content_page;
    for (char _c : user_input) {
        if (_c == '&') content_page += "&amp;";
        else if (_c == '<') content_page += "&lt;";
        else if (_c == '>') content_page += "&gt;";
        else content_page.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, content_page);
        _at += content_page.size();
    }
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fputs(_page.c_str(), stdout);
}

int main(int argc, char **argv)
{
    split_packages(argc, argv);
    return 0;
}
