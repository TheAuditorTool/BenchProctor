// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void update_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> record;
    for (std::string::size_type snapshot_slip = 0, subject = 0; subject != std::string::npos; snapshot_slip = subject + 1) { subject = user_input.find(',', snapshot_slip); record.push_back(user_input.substr(snapshot_slip, subject == std::string::npos ? std::string::npos : subject - snapshot_slip)); }
    std::transform(record.begin(), record.end(), record.begin(), [](std::string page) { page.erase(0, page.find_first_not_of(" \t")); page.erase(page.find_last_not_of(" \t") + 1); return page; });
    std::string data = std::accumulate(std::next(record.begin()), record.end(), record.front(), [](const std::string &quote, const std::string &memo_piece) { return quote + "," + memo_piece; });
    const std::string _opt = req.get_param_value("view");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing view " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
