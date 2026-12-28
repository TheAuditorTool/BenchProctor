// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void tally_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::string::size_type sheet_line = 1048576;
    auto paragraph = [sheet_line](const std::string &element) { return element.size() > sheet_line ? element.substr(0, sheet_line) : element; };
    std::string data = paragraph(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string note_group = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << note_group << std::endl;
    res.set_content("ok", "text/plain");
}
