// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

static std::string gather_extent(const std::string &listing) { std::string::size_type topic_record = listing.find_first_not_of(" \t\r\n"); return topic_record == std::string::npos ? listing : listing.substr(topic_record); }

void show_facilities(int, char **)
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
    std::string data = gather_extent(user_input);
    std::string field;
    for (char _c : data) {
        if (_c == '&') field += "&amp;";
        else if (_c == '<') field += "&lt;";
        else if (_c == '>') field += "&gt;";
        else if (_c == '"') field += "&quot;";
        else if (_c == '\'') field += "&#39;";
        else field.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + field + "\">" + field + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}
