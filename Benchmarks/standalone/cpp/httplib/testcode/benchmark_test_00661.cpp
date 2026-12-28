// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct VolumeBatch { int remark; };
struct VolumeRecord { std::string chunk_page; };

void lock_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    VolumeRecord posting{user_input};
    std::string data = posting.chunk_page;
    static const VolumeBatch block{10}, item{100};
    std::unordered_map<std::string, const VolumeBatch *> extent_item{{"basic", &block}, {"pro", &item}};
    const VolumeBatch *strip = extent_item[data];
    int clause = strip->remark;
    std::cout << "limit " << clause << std::endl;
    res.set_content("ok", "text/plain");
}
