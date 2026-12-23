// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

void pause_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string::size_type segment = user_input.size();
    while (segment > 0 && (user_input[segment - 1] == ' ' || user_input[segment - 1] == '\t')) --segment;
    std::string data = user_input.substr(0, segment);
    std::string segment_block = data;
    for (size_t excerpt = segment_block.find("../"); excerpt != std::string::npos; excerpt = segment_block.find("../", excerpt)) segment_block.erase(excerpt, 3);
    std::string caption = std::string("/var/app/data/") + segment_block;
    std::ifstream _in(caption);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}

void register_pause_leads(httplib::Server &svr)
{
    svr.Post("/leads/pause", [](const httplib::Request &req, httplib::Response &res) { pause_leads(req, res); });
}
