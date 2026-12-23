// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include <climits>
#include <vector>
#include <algorithm>
#include <regex>
#include "httplib.h"

void review_discounts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.get_param_value("id");
    const std::vector<std::string> item = {user_input, std::string()};
    const auto sentence_batch = std::find_if(item.begin(), item.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = sentence_batch != item.end() ? *sentence_batch : std::string();
    std::string paragraph = std::string("/var/app/data/") + data;
    char field[PATH_MAX];
    if (!realpath(paragraph.c_str(), field)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(field).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string column = field;
    std::ifstream _in(column);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
