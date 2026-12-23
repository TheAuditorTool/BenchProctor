// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_dispute(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_param_value("id");
    std::string ledger;
    for (std::string::size_type _i = 0; _i < transcript.size(); ++_i) {
        if (transcript[_i] == '%' && _i + 2 < transcript.size()) {
            ledger.push_back((char)std::strtol(transcript.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { ledger.push_back(transcript[_i]); }
    }
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string remittance = ledger.size() <= 256 && std::regex_match(ledger, _re) ? ledger : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << remittance << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
