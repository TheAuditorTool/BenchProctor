// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

void track_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    res.set_redirect(arg, 302);
}

void register_track_patients(httplib::Server &svr)
{
    svr.Post("/patients/track", [](const httplib::Request &req, httplib::Response &res) { track_patients(req, res); });
}
