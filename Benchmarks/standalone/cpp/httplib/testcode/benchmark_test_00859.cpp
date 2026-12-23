// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct VolumeSlip { std::string clause; };
struct CreateCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CreateCampaignsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale=" << _opt_text.data() << '\n';
    std::string user_input = req.get_param_value("id");
    VolumeSlip quote_batch{user_input};
    std::string data = quote_batch.clause;
    char *_dst = new char[16];
    size_t topic = data.size();
    std::memcpy(_dst, data.c_str(), topic + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
