// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct PamphletTile { virtual std::string convert_slip() const = 0; virtual ~PamphletTile() = default; };
struct AlbumSlip : PamphletTile { std::string topic; explicit AlbumSlip(const std::string &topic_block) : topic(topic_block) {} std::string convert_slip() const override { return topic; } };

void assign_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    AlbumSlip snapshot(user_input);
    const PamphletTile &detail = snapshot;
    std::string data = detail.convert_slip();
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
