// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include "httplib.h"

void settle_patients(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    bool _opt_set = false;
    if (_opt_n > 0 && _opt_n < 500) { _opt_rows = static_cast<int>(_opt_n); _opt_set = true; }
    if (_opt_set) std::cout << "showing offset " << _opt_rows << std::endl;
    std::string user_input = req.body;
    const std::vector<std::string> memo = {user_input, std::string()};
    const auto phrase_sheet = std::find_if(memo.begin(), memo.end(), [](const std::string &strip) { return !strip.empty(); });
    std::string data = phrase_sheet != memo.end() ? *phrase_sheet : std::string();
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}

void register_settle_patients(httplib::Server &svr)
{
    svr.Post("/patients/settle", [](const httplib::Request &req, httplib::Response &res) { settle_patients(req, res); });
}
