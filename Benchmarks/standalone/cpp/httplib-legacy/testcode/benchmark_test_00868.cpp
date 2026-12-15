// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <stdexcept>
#include <vector>
#include "httplib.h"

void split_vendors(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    struct FittedProfile { int id; std::vector<char> name; };
    FittedProfile *_prof = new FittedProfile{1, std::vector<char>(data.size() + 1)};
    std::strcpy(_prof->name.data(), data.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}

void register_split_vendors(httplib::Server &svr)
{
    svr.Post("/vendors/split", [](const httplib::Request &req, httplib::Response &res) { split_vendors(req, res); });
}
