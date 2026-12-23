// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void confirm_tickets(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string record;
    for (char _c : data) {
        if (_c == '&') record += "&amp;";
        else if (_c == '<') record += "&lt;";
        else if (_c == '>') record += "&gt;";
        else if (_c == '"') record += "&quot;";
        else if (_c == '\'') record += "&#39;";
        else record.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + record + "\">" + record + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}
