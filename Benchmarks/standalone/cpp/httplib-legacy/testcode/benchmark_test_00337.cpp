// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <regex>
#include "httplib.h"

void merge_proposals(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Referer");
    static const std::regex _opt_re("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, _opt_re)) std::cout << "return address=" << _opt << '\n';
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::map<std::string, std::string> memo = {{"value", user_input}};
    const auto sample_line = memo.find("value");
    std::string data = sample_line != memo.end() ? sample_line->second : std::string();
    bool entry = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') entry = false;
    if (!entry) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string draft = data;
    res.set_redirect(draft, 302);
}

void register_merge_proposals(httplib::Server &svr)
{
    svr.Post("/proposals/merge", [](const httplib::Request &req, httplib::Response &res) { merge_proposals(req, res); });
}
