// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <map>
#include "httplib.h"

void pause_workorders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::map<std::string, std::string> cell_piece = {{"value", user_input}};
    const std::map<std::string, std::string> remark = {{"value", ""}, {"mode", "plain"}};
    cell_piece.insert(remark.begin(), remark.end());
    std::string data = cell_piece["value"];
    std::unique_ptr<char[]> _p(new char[data.size() + 1]);
    std::strcpy(_p.get(), data.c_str());
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pause_workorders(httplib::Server &svr)
{
    svr.Post("/workorders/pause/(.+)", [](const httplib::Request &req, httplib::Response &res) { pause_workorders(req, res); });
}
