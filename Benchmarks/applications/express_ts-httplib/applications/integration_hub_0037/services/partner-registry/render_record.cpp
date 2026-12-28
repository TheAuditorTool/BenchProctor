// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_record(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("field");
    std::string::size_type _trim_end = heading.size();
    while (_trim_end > 0 && (heading[_trim_end - 1] == ' ' || heading[_trim_end - 1] == '\t')) --_trim_end;
    std::string handshake = heading.substr(0, _trim_end);
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string preface = handshake.size() <= 256 && std::regex_match(handshake, _re) ? handshake : std::string("default");
    std::string _path = std::string("/var/app/data/") + preface;
    res.set_file_content(_path);
}
