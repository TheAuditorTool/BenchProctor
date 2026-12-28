// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct ProfileRecord { int id; char name[16]; };
struct TrackVouchersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TrackVouchersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    const std::vector<std::string> block = {user_input, std::string()};
    const auto passage_batch = std::find_if(block.begin(), block.end(), [](const std::string &sample) { return !sample.empty(); });
    std::string data = passage_batch != block.end() ? *passage_batch : std::string();
    const std::string _opt = req.get_param_value("lang");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale: " << _opt_text.data() << std::endl;
    ProfileRecord *_prof = new ProfileRecord();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
