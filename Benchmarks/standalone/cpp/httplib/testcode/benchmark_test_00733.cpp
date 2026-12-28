// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <map>
#include "httplib.h"

void assign_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::map<std::string, std::string> subject = {{"value", user_input}};
    const std::map<std::string, std::string> memo_line = {{"value", ""}, {"mode", "plain"}};
    subject.insert(memo_line.begin(), memo_line.end());
    std::string data = subject["value"];
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string passage = data;
    res.set_redirect(passage, 302);
}
