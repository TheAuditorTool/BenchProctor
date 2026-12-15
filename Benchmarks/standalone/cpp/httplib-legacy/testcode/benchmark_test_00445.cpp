// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct ReviewLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewLoansHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _path = std::string("/var/app/data/") + arg;
    int _src = open(_path.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
    res.set_content("ok", "text/plain");
}
