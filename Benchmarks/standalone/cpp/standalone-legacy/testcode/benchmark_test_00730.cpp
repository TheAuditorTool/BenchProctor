// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void hold_dispatches(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string extent;
    for (char _c : data) {
        if (_c == '&') extent += "&amp;";
        else if (_c == '<') extent += "&lt;";
        else if (_c == '>') extent += "&gt;";
        else if (_c == '"') extent += "&quot;";
        else if (_c == '\'') extent += "&#39;";
        else extent.push_back(_c);
    }
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + extent + "\">" + extent + "</div>") << std::endl;
}
