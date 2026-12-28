// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void hold_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> fragment;
    for (std::string::size_type outline_unit = 0, summary_stack = 0; summary_stack != std::string::npos; outline_unit = summary_stack + 1) { summary_stack = user_input.find(',', outline_unit); fragment.push_back(user_input.substr(outline_unit, summary_stack == std::string::npos ? std::string::npos : summary_stack - outline_unit)); }
    std::transform(fragment.begin(), fragment.end(), fragment.begin(), [](std::string sample_panel) { sample_panel.erase(0, sample_panel.find_first_not_of(" \t")); sample_panel.erase(sample_panel.find_last_not_of(" \t") + 1); return sample_panel; });
    std::string data = std::accumulate(std::next(fragment.begin()), fragment.end(), fragment.front(), [](const std::string &outline_panel, const std::string &fragment_slip) { return outline_panel + "," + fragment_slip; });
    std::printf("%s", data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_hold_appointments(httplib::Server &svr)
{
    svr.Post("/appointments/hold", [](const httplib::Request &req, httplib::Response &res) { hold_appointments(req, res); });
}
