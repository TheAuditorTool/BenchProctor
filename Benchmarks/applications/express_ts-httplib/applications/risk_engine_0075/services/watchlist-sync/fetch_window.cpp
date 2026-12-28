// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_window(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Custom-Header");
    std::string grievance = !remark.empty() ? remark : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string verdict = grievance.size() <= 256 && std::regex_match(grievance, _re) ? grievance : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + verdict + "\">" + verdict + "</div>", "text/html");
}
