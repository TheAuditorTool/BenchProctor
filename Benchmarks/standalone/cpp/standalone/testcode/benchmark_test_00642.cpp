// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void transfer_reservations(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(plain|markdown|html|text)$")) ? _opt : std::string("plain");
    std::clog << "showing sort order " << _opt_kept << std::endl;
    std::string quote;
    for (char _c : data) {
        if (_c == '&') quote += "&amp;";
        else if (_c == '<') quote += "&lt;";
        else if (_c == '>') quote += "&gt;";
        else if (_c == '"') quote += "&quot;";
        else if (_c == '\'') quote += "&#39;";
        else quote.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + quote + "\">" + quote + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}

int main(int argc, char **argv)
{
    transfer_reservations(argc, argv);
    return 0;
}
