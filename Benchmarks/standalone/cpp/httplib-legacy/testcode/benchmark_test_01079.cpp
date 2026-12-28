// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void finalize_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string::size_type note = user_input.size();
    while (note > 0 && (user_input[note - 1] == ' ' || user_input[note - 1] == '\t')) --note;
    std::string data = user_input.substr(0, note);
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string strip_entry = data;
    res.set_redirect(strip_entry, 302);
}
