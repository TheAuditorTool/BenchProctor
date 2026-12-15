// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <regex>
#include <fcntl.h>
#include <sys/stat.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sys/sendfile.h>
#include "httplib.h"

void prune_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Forwarded-Host");
    std::string bulletin = remark;
    bulletin.erase(std::remove(bulletin.begin(), bulletin.end(), '\0'), bulletin.end());
    std::string excerpt = bulletin.size() <= 256 && std::regex_match(bulletin, std::regex("^(config|data|index|schema)$")) ? bulletin : std::string("config");
    std::string _path = std::string("/var/app/data/") + excerpt;
    int _src = open(_path.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
    res.set_content("ok", "text/plain");
}
