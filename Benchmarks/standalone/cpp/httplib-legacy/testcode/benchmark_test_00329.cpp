// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

void reassign_estimates(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const std::vector<std::string> caption = {user_input, std::string()};
    const auto element_block = std::find_if(caption.begin(), caption.end(), [](const std::string &phrase) { return !phrase.empty(); });
    std::string data = element_block != caption.end() ? *element_block : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string sheet = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _export = std::string("user,status\r\n") + sheet + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}

void register_reassign_estimates(httplib::Server &svr)
{
    svr.Post("/estimates/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_estimates(req, res); });
}
