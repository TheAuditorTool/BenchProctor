// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void duplicate_venues(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string _opt_text;
    for (char _opt_c : _opt) {
        if (_opt_c == '&') _opt_text += "&amp;";
        else if (_opt_c == '<') _opt_text += "&lt;";
        else if (_opt_c == '>') _opt_text += "&gt;";
        else if (_opt_c == '"') _opt_text += "&quot;";
        else if (_opt_c == '\'') _opt_text += "&#39;";
        else _opt_text.push_back(_opt_c);
    }
    std::clog << "showing view " << _opt_text << std::endl;
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + data + "\">" + data + "</div>") << std::endl;
}

int main(int argc, char **argv)
{
    duplicate_venues(argc, argv);
    return 0;
}
