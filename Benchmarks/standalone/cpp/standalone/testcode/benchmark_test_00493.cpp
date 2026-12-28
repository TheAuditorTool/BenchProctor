// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>

void notify_orders(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string note;
    for (char heading_panel : _opt) {
        if (heading_panel == '&') note += "&amp;";
        else if (heading_panel == '<') note += "&lt;";
        else if (heading_panel == '>') note += "&gt;";
        else if (heading_panel == '"') note += "&quot;";
        else if (heading_panel == '\'') note += "&#39;";
        else note.push_back(heading_panel);
    }
    std::clog << "showing locale " << note << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int quote = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(quote > 0 ? static_cast<std::string::size_type>(quote) : 0, '\0');
    if (quote > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << data << "</h1></main>";
    std::string _html = _out.str();
    std::cout << "Content-Type: text/html\r\n\r\n" << _html;
}

int main(int argc, char **argv)
{
    notify_orders(argc, argv);
    return 0;
}
