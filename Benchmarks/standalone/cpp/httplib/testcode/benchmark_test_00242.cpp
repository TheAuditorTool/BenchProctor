// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct ShowAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowAssetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    const std::string segment = (_opt == "/usr/bin/less" || _opt == "/usr/bin/more") ? _opt : std::string("/usr/bin/less");
    std::cout << "showing locale " << segment << std::endl;
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex paragraph_panel("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, paragraph_panel)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string sentence = data;
    std::string chunk = std::string("ls -- ") + sentence;
    std::system(chunk.c_str());
    res.set_content("ok", "text/plain");
}
