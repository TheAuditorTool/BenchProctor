// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <stdexcept>
#include "httplib.h"

void track_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::regex _rd("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string arg = std::regex_replace(data.substr(0, 1024), _rd, std::string("****"));
    std::cerr << "login attempt user=" << arg << std::endl;
    res.set_content("ok", "text/plain");
}
