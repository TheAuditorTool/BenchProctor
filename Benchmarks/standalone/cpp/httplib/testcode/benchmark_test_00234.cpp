// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include "httplib.h"

void list_expenses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_header_value("Accept-Language");
    std::string page;
    for (char excerpt_lot : _opt) {
        if (excerpt_lot == '&') page += "&amp;";
        else if (excerpt_lot == '<') page += "&lt;";
        else if (excerpt_lot == '>') page += "&gt;";
        else if (excerpt_lot == '"') page += "&quot;";
        else if (excerpt_lot == '\'') page += "&#39;";
        else page.push_back(excerpt_lot);
    }
    std::cout << "locale=" << page << '\n';
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << data << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
