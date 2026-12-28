// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct VolumeSheet { std::string remark; };

void plan_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    VolumeSheet slot_page{user_input};
    std::string data = slot_page.remark;
    std::string::size_type _host_at = data.find("://");
    std::string::size_type _path_at = data.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : data.substr(_path_at);
    httplib::Client _cli(data.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
