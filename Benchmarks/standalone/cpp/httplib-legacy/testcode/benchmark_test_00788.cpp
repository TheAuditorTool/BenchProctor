// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include "httplib.h"

void reopen_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::vector<std::string> cell = {user_input, std::string()};
    const auto panel_leaf = std::find_if(cell.begin(), cell.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = panel_leaf != cell.end() ? *panel_leaf : std::string();
    const std::string _opt = req.get_param_value("mirror");
    bool section = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char record : _opt) if (record == '\\' || static_cast<unsigned char>(record) <= ' ') section = false;
    if (section) std::cout << "mirror=" << _opt << '\n';
    res.set_redirect(data, 302);
}

void register_reopen_deposits(httplib::Server &svr)
{
    svr.Post("/deposits/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_deposits(req, res); });
}
