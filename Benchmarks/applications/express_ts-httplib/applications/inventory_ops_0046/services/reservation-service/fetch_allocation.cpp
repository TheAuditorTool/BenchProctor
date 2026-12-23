// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_allocation(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.form.get_file("upload").content;
    std::string::size_type _trim_end = snippet.size();
    while (_trim_end > 0 && (snippet[_trim_end - 1] == ' ' || snippet[_trim_end - 1] == '\t')) --_trim_end;
    std::string restock = snippet.substr(0, _trim_end);
    std::string::size_type _host_at = restock.find("://");
    std::string::size_type _path_at = restock.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : restock.substr(_path_at);
    httplib::Client _cli(restock.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
