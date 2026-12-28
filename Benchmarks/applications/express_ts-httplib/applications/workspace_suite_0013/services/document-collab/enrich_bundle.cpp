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
#include <climits>
#include "httplib.h"

void enrich_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.body;
    std::string memo;
    switch (notice.empty() ? '\0' : notice[0]) {
        case '\0':
            memo.clear();
            break;
        default:
            memo = notice;
            break;
    }
    std::string _joined = std::string("/var/app/data/") + memo;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string passage = _resolved;
    int _src = open(passage.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
    res.set_content("ok", "text/plain");
}
