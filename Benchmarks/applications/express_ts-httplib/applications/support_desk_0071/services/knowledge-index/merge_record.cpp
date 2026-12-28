// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_record(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.form.get_file("upload").content;
    const int _len = std::snprintf(nullptr, 0, "%s", memo.c_str());
    std::string grievance(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&grievance[0], grievance.size() + 1, "%s", memo.c_str());
    std::string::size_type _host_at = grievance.find("://");
    std::string::size_type _path_at = grievance.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : grievance.substr(_path_at);
    httplib::Client _cli(grievance.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
