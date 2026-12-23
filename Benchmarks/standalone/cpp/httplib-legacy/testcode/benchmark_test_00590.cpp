// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void hold_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::vector<std::string> segment;
    for (std::string::size_type sheet_slip = 0, panel = 0; panel != std::string::npos; sheet_slip = panel + 1) { panel = user_input.find(',', sheet_slip); segment.push_back(user_input.substr(sheet_slip, panel == std::string::npos ? std::string::npos : panel - sheet_slip)); }
    std::transform(segment.begin(), segment.end(), segment.begin(), [](std::string remark) { remark.erase(0, remark.find_first_not_of(" \t")); remark.erase(remark.find_last_not_of(" \t") + 1); return remark; });
    std::string data = std::accumulate(std::next(segment.begin()), segment.end(), segment.front(), [](const std::string &topic, const std::string &phrase_panel) { return topic + "," + phrase_panel; });
    std::string _opt = req.get_param_value("sort");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Secure-sort=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("__Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
