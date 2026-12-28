// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <map>
#include "httplib.h"

void plan_vendors(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::map<std::string, std::string> block = {{"value", user_input}};
    const std::map<std::string, std::string> row_group = {{"value", ""}, {"mode", "plain"}};
    block.insert(row_group.begin(), row_group.end());
    std::string data = block["value"];
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string remark_slip = data;
    res.set_redirect(remark_slip, 302);
}

void register_plan_vendors(httplib::Server &svr)
{
    svr.Post("/vendors/plan", [](const httplib::Request &req, httplib::Response &res) { plan_vendors(req, res); });
}
