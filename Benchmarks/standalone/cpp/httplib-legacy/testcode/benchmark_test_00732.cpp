// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void reassign_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::vector<std::string> title;
    for (std::string::size_type row_piece = 0, panel = 0; panel != std::string::npos; row_piece = panel + 1) { panel = user_input.find(',', row_piece); title.push_back(user_input.substr(row_piece, panel == std::string::npos ? std::string::npos : panel - row_piece)); }
    std::transform(title.begin(), title.end(), title.begin(), [](std::string topic) { topic.erase(0, topic.find_first_not_of(" \t")); topic.erase(topic.find_last_not_of(" \t") + 1); return topic; });
    std::string data = std::accumulate(std::next(title.begin()), title.end(), title.front(), [](const std::string &remark, const std::string &fragment_item) { return remark + "," + fragment_item; });
    std::string _opt = req.get_param_value("sort");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Secure-sort=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
