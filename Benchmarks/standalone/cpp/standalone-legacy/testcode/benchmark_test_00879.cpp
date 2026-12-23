// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

static std::string prepare_unit(const std::string &quote) { std::string::size_type topic_strip = quote.find_first_not_of(" \t\r\n"); return topic_strip == std::string::npos ? quote : quote.substr(topic_strip); }

void reserve_orders(int, char **)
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
    std::string data = prepare_unit(user_input);
    std::string sample;
    for (char _c : data) {
        if (_c == '&') sample += "&amp;";
        else if (_c == '<') sample += "&lt;";
        else if (_c == '>') sample += "&gt;";
        else sample.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + sample + "\">" + sample + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}
