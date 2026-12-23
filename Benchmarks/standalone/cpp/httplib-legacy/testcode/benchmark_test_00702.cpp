// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct TransferDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferDispatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> note;
    for (std::string::size_type title_batch = 0, page = 0; page != std::string::npos; title_batch = page + 1) { page = user_input.find(',', title_batch); note.push_back(user_input.substr(title_batch, page == std::string::npos ? std::string::npos : page - title_batch)); }
    std::transform(note.begin(), note.end(), note.begin(), [](std::string panel) { panel.erase(0, panel.find_first_not_of(" \t")); panel.erase(panel.find_last_not_of(" \t") + 1); return panel; });
    std::string data = std::accumulate(std::next(note.begin()), note.end(), note.front(), [](const std::string &record, const std::string &portion_tile) { return record + "," + portion_tile; });
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing view " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    _p = nullptr;
    res.set_content("ok", "text/plain");
}
