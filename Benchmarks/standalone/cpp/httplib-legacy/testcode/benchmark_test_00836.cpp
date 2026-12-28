// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

struct AssignWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void AssignWorkordersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::map<std::string, std::string> chunk = {{"value", user_input}};
    const std::map<std::string, std::string> segment_batch = {{"value", ""}, {"mode", "plain"}};
    chunk.insert(segment_batch.begin(), segment_batch.end());
    std::string data = chunk["value"];
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    delete[] _p;
    _p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
