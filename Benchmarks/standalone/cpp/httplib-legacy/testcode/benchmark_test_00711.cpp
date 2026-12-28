// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }

void duplicate_benefits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "view=" << _opt_copy << '\n';
    } while (0);
    delete[] _opt_copy;
    std::string user_input = req.matches[1].str();
    std::vector<std::string> extent;
    for (std::string::size_type entry_field = 0, memo = 0; memo != std::string::npos; entry_field = memo + 1) { memo = user_input.find(',', entry_field); extent.push_back(user_input.substr(entry_field, memo == std::string::npos ? std::string::npos : memo - entry_field)); }
    std::transform(extent.begin(), extent.end(), extent.begin(), [](std::string element) { element.erase(0, element.find_first_not_of(" \t")); element.erase(element.find_last_not_of(" \t") + 1); return element; });
    std::string data = std::accumulate(std::next(extent.begin()), extent.end(), extent.front(), [](const std::string &portion, const std::string &cell_slip) { return portion + "," + cell_slip; });
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    delete[] _note;
    res.set_content("ok", "text/plain");
}

void register_duplicate_benefits(httplib::Server &svr)
{
    svr.Post("/benefits/duplicate/(.+)", [](const httplib::Request &req, httplib::Response &res) { duplicate_benefits(req, res); });
}
