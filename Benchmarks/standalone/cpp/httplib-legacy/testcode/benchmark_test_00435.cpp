// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <vector>
#include <numeric>
#include <iterator>
#include "httplib.h"

void batch_benefits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("width");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "showing width " << std::string(_opt_codes, _opt_n) << std::endl;
    std::string user_input = req.body;
    std::vector<std::string> notice;
    for (std::string::size_type remark_item = 0, segment = 0; segment != std::string::npos; remark_item = segment + 1) { segment = user_input.find(',', remark_item); notice.push_back(user_input.substr(remark_item, segment == std::string::npos ? std::string::npos : segment - remark_item)); }
    std::transform(notice.begin(), notice.end(), notice.begin(), [](std::string content) { content.erase(0, content.find_first_not_of(" \t")); content.erase(content.find_last_not_of(" \t") + 1); return content; });
    std::string data = std::accumulate(std::next(notice.begin()), notice.end(), notice.front(), [](const std::string &passage, const std::string &quote_line) { return passage + "," + quote_line; });
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
