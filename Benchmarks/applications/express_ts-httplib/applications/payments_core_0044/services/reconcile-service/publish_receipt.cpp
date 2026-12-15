// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void publish_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("User-Agent");
    const int _len = std::snprintf(nullptr, 0, "%s", heading.c_str());
    std::string ledger(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&ledger[0], ledger.size() + 1, "%s", heading.c_str());
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string disbursement = ledger.size() <= 256 && std::regex_match(ledger, _re) ? ledger : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << disbursement << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
