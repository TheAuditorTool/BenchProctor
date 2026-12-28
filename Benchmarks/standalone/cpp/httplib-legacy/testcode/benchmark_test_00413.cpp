// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include <map>
#include "httplib.h"

void review_periods(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const std::map<std::string, std::string> slot = {{"value", user_input}};
    const auto panel_batch = slot.find("value");
    std::string data = panel_batch != slot.end() ? panel_batch->second : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%]+$");
    std::string tile_leaf = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << tile_leaf << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_review_periods(httplib::Server &svr)
{
    svr.Post("/periods/review", [](const httplib::Request &req, httplib::Response &res) { review_periods(req, res); });
}
