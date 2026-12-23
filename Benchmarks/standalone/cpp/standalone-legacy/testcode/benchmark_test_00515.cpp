// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

static std::string settle_panel(const std::string &quote) { std::string::size_type snapshot_block = quote.find_first_not_of(" \t\r\n"); return snapshot_block == std::string::npos ? quote : quote.substr(snapshot_block); }

void plan_rewards(int, char **)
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
    std::string data = settle_panel(user_input);
    std::string extent;
    for (char _c : data) {
        if (_c == '&') extent += "&amp;";
        else if (_c == '<') extent += "&lt;";
        else if (_c == '>') extent += "&gt;";
        else if (_c == '"') extent += "&quot;";
        else if (_c == '\'') extent += "&#39;";
        else extent.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + extent + "\">" + extent + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}
