// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void settle_lessons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string caption = data;
    for (size_t piece_column = caption.find("../"); piece_column != std::string::npos; piece_column = caption.find("../", piece_column)) caption.erase(piece_column, 3);
    std::string notice = std::string("/var/app/data/") + caption;
    res.set_file_content(notice);
}
