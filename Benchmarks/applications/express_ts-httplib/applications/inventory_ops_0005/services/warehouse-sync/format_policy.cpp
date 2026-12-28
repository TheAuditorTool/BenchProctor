// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sys/sendfile.h>
#include "httplib.h"

void format_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.body;
    std::string::size_type _trim_end = remark.size();
    while (_trim_end > 0 && (remark[_trim_end - 1] == ' ' || remark[_trim_end - 1] == '\t')) --_trim_end;
    std::string restock = remark.substr(0, _trim_end);
    std::string _path = std::string("/var/app/data/") + restock;
    int _src = open(_path.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
    res.set_content("ok", "text/plain");
}
