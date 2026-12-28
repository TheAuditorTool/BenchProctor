// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sys/sendfile.h>
#include "httplib.h"

void audit_window(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.form.get_file("file").filename;
    const int _len = std::snprintf(nullptr, 0, "%s", preface.c_str());
    std::string handshake(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&handshake[0], handshake.size() + 1, "%s", preface.c_str());
    std::string synopsis = std::string("/var/app/data/") + handshake.substr(handshake.find_last_of('/') + 1);
    int _src = open(synopsis.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
    res.set_content("ok", "text/plain");
}
