// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void extend_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::vector<std::string> caption;
    for (std::string::size_type row_line = 0, element = 0; element != std::string::npos; row_line = element + 1) { element = user_input.find(',', row_line); caption.push_back(user_input.substr(row_line, element == std::string::npos ? std::string::npos : element - row_line)); }
    std::transform(caption.begin(), caption.end(), caption.begin(), [](std::string item) { item.erase(0, item.find_first_not_of(" \t")); item.erase(item.find_last_not_of(" \t") + 1); return item; });
    std::string data = std::accumulate(std::next(caption.begin()), caption.end(), caption.front(), [](const std::string &draft, const std::string &detail_sheet) { return draft + "," + detail_sheet; });
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    std::cout.write(_p, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_p);
    res.set_content("ok", "text/plain");
}
