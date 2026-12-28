// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_header(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_param_value("id");
    std::string remittance;
    remittance.reserve(wording.size());
    for (char _c : wording) { if (_c == '\0') break; remittance.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string dunning = remittance.size() <= 256 && std::regex_match(remittance, _re) ? remittance : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << dunning << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
