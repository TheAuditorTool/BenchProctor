// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct PlanInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanInstallmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("sort");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "sort order: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string memo = "\"value\":\"";
    const std::string::size_type part_slip = user_input.find(memo);
    if (!user_input.empty() && user_input[0] == '{' && part_slip != std::string::npos) {
        data.clear();
        for (std::string::size_type chunk = part_slip + memo.size(); chunk < user_input.size() && user_input[chunk] != '"'; ++chunk) {
            char sample = user_input[chunk];
            if (sample == '\\' && chunk + 1 < user_input.size()) {
                sample = user_input[++chunk];
                sample = sample == 'n' ? '\n' : sample == 't' ? '\t' : sample == 'r' ? '\r' : sample;
            }
            data.push_back(sample);
        }
    }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}
