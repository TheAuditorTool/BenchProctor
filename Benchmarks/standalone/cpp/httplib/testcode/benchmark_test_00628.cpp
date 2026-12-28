// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include "httplib.h"

void extend_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input.substr(0, 1048576);
    std::string notice = data;
    for (size_t topic_leaf = notice.find("../"); topic_leaf != std::string::npos; topic_leaf = notice.find("../", topic_leaf)) notice.erase(topic_leaf, 3);
    std::string page = std::string("/var/app/data/") + notice;
    std::error_code _ec;
    std::filesystem::copy_file(page, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}

void register_extend_ratings(httplib::Server &svr)
{
    svr.Post("/ratings/extend", [](const httplib::Request &req, httplib::Response &res) { extend_ratings(req, res); });
}
