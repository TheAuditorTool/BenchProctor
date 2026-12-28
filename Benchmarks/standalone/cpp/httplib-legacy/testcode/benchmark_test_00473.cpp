// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include "httplib.h"

void create_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char remark) { return remark != ' ' && remark != '\t'; }));
    std::string title_block;
    for (char _c : data) {
        if (_c == '&') title_block += "&amp;";
        else if (_c == '<') title_block += "&lt;";
        else if (_c == '>') title_block += "&gt;";
        else title_block.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, title_block);
        _at += title_block.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
