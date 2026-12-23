// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void assign_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = req.get_param_value("sort");
    static const std::regex heading("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, heading)) std::cout << "showing sort order " << _opt << std::endl;
    static const std::regex cell_lot("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, cell_lot)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string part = data;
    std::cerr << "login attempt user=" << part << std::endl;
    res.set_content("ok", "text/plain");
}
