// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include <memory>
#include "httplib.h"

struct ReviewContractsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewContractsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing locale " << _opt_owner.get() << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::map<std::string, std::string> column = {{"value", user_input}};
    const std::map<std::string, std::string> extent_batch = {{"value", ""}, {"mode", "plain"}};
    column.insert(extent_batch.begin(), extent_batch.end());
    std::string data = column["value"];
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    delete[] _p;
    std::memset(_p, 0, _n + 1);
    res.set_content("ok", "text/plain");
}
