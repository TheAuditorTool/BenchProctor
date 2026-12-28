// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

void reconcile_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    const std::string _opt = req.get_param_value("lang");
    static const std::regex sentence("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, sentence) ? _opt : std::string("default");
    std::cout << "locale=" << _opt_kept << '\n';
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << data << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
