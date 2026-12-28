// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <regex>

void rate_rosters(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string quote;
    for (char portion_sheet : _opt) {
        if (portion_sheet == '&') quote += "&amp;";
        else if (portion_sheet == '<') quote += "&lt;";
        else if (portion_sheet == '>') quote += "&gt;";
        else if (portion_sheet == '"') quote += "&quot;";
        else if (portion_sheet == '\'') quote += "&#39;";
        else quote.push_back(portion_sheet);
    }
    std::clog << "showing locale " << quote << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int note = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(note > 0 ? static_cast<std::string::size_type>(note) : 0, '\0');
    if (note > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string section = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << section << "</h1></main>";
    std::string _html = _out.str();
    std::cout << "Content-Type: text/html\r\n\r\n" << _html;
}

int main(int argc, char **argv)
{
    rate_rosters(argc, argv);
    return 0;
}
