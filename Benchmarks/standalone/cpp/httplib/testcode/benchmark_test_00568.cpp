// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include "httplib.h"

void plan_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type topic = 0; topic < user_input.size(); ++topic) {
        if (user_input[topic] == '%' && topic + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(topic + 1, 2).c_str(), nullptr, 16));
            topic += 2;
        } else { data.push_back(user_input[topic]); }
    }
    std::string summary_part = data;
    for (size_t note = summary_part.find("../"); note != std::string::npos; note = summary_part.find("../", note)) summary_part.erase(note, 3);
    std::string clause = std::string("/var/app/data/") + summary_part;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", clause, _ec);
    res.set_content("ok", "text/plain");
}

void register_plan_trainings(httplib::Server &svr)
{
    svr.Post("/trainings/plan", [](const httplib::Request &req, httplib::Response &res) { plan_trainings(req, res); });
}
