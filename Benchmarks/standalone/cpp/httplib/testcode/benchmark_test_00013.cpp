// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <algorithm>
#include "httplib.h"

void publish_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex posting("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string chunk_unit = data.size() <= 256 && std::regex_match(data, posting) ? data : std::string("default");
    std::string caption = std::string("ls -- ") + chunk_unit;
    std::system(caption.c_str());
    res.set_content("ok", "text/plain");
}
