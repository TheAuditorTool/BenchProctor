// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_comment(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.body;
    std::string::size_type _host_at = note.find("://");
    std::string::size_type _path_at = note.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : note.substr(_path_at);
    httplib::Client _cli(note.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
