// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_header_value("Accept");
    std::string caption = excerpt;
    caption.erase(caption.begin(), std::find_if(caption.begin(), caption.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string::size_type _host_at = caption.find("://");
    std::string::size_type _path_at = caption.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : caption.substr(_path_at);
    httplib::Client _cli(caption.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
