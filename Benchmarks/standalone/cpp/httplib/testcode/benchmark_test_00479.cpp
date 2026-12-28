// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <map>
#include "httplib.h"

void resume_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::map<std::string, std::string> block = {{"value", user_input}};
    const std::map<std::string, std::string> segment_block = {{"value", ""}, {"mode", "plain"}};
    block.insert(segment_block.begin(), segment_block.end());
    std::string data = block["value"];
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string subject = data;
    res.set_redirect(subject, 302);
}
