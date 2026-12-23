// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct ChronicleStack { virtual std::string adapt_group() const = 0; virtual ~ChronicleStack() = default; };
struct VolumeLeaf : ChronicleStack { std::string outline; explicit VolumeLeaf(const std::string &outline_item) : outline(outline_item) {} std::string adapt_group() const override { return outline; } };

void publish_programs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    VolumeLeaf snapshot(user_input);
    const ChronicleStack &tile = snapshot;
    std::string data = tile.adapt_group();
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep ? _sep[3] : '?');
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
