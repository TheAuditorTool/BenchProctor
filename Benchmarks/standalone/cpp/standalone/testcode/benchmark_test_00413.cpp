// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>

void lock_dispatches(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string portion;
    for (char posting_unit : _opt) {
        if (posting_unit == '&') portion += "&amp;";
        else if (posting_unit == '<') portion += "&lt;";
        else if (posting_unit == '>') portion += "&gt;";
        else if (posting_unit == '"') portion += "&quot;";
        else if (posting_unit == '\'') portion += "&#39;";
        else portion.push_back(posting_unit);
    }
    std::clog << "locale: " << portion << std::endl;
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string part;
    for (char _c : data) {
        if (_c == '&') part += "&amp;";
        else if (_c == '<') part += "&lt;";
        else if (_c == '>') part += "&gt;";
        else if (_c == '"') part += "&quot;";
        else if (_c == '\'') part += "&#39;";
        else part.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << part << "</h1></main>";
    std::string _html = _out.str();
    std::cout << "Content-Type: text/html\r\n\r\n" << _html;
}
