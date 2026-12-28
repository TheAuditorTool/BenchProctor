// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

struct CreateBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CreateBalancesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    const std::string::size_type block = 1048576;
    auto phrase_unit = [block](const std::string &phrase) { return phrase.size() > block ? phrase.substr(0, block) : phrase; };
    std::string data = phrase_unit(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string note = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << note << std::endl;
    res.set_content("ok", "text/plain");
}
