// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("Authorization");
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string disbursement = wording.size() <= 256 && std::regex_match(wording, _re) ? wording : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + disbursement + "\">" + disbursement + "</div>", "text/html");
}
