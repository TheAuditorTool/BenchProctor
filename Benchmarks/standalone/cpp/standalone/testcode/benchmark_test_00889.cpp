// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <regex>

void reserve_warranties(int, char **)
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
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex title_row("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, title_row) ? _opt : std::string("default");
    std::clog << "client=" << _opt_kept << '\n';
    std::string sheet_strip;
    for (char _c : data) {
        if (_c == '&') sheet_strip += "&amp;";
        else if (_c == '<') sheet_strip += "&lt;";
        else if (_c == '>') sheet_strip += "&gt;";
        else if (_c == '"') sheet_strip += "&quot;";
        else if (_c == '\'') sheet_strip += "&#39;";
        else sheet_strip.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << sheet_strip << "</h1></main>";
    std::string _html = _out.str();
    std::cout << "Content-Type: text/html\r\n\r\n" << _html;
}

int main(int argc, char **argv)
{
    reserve_warranties(argc, argv);
    return 0;
}
