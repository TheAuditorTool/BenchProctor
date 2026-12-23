// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include <sstream>
#include "httplib.h"

void publish_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream subject;
    subject << user_input;
    std::string data = subject.str();
    static const std::regex detail_unit("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, detail_unit)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string caption = data;
    const std::vector<std::string> _fields = {"user", caption, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
    res.set_content("ok", "text/plain");
}

void register_publish_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/publish", [](const httplib::Request &req, httplib::Response &res) { publish_subscriptions(req, res); });
}
