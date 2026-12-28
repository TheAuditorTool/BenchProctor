// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <stdexcept>
#include "httplib.h"

struct ArchiveWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveWarehousesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const char *_found = std::strchr(data.c_str(), '=');
    if (_found == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
