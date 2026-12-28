// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void lock_guests(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> page;
    for (std::string::size_type element_batch = 0, clause = 0; clause != std::string::npos; element_batch = clause + 1) { clause = user_input.find(',', element_batch); page.push_back(user_input.substr(element_batch, clause == std::string::npos ? std::string::npos : clause - element_batch)); }
    std::transform(page.begin(), page.end(), page.begin(), [](std::string notice) { notice.erase(0, notice.find_first_not_of(" \t")); notice.erase(notice.find_last_not_of(" \t") + 1); return notice; });
    std::string data = std::accumulate(std::next(page.begin()), page.end(), page.front(), [](const std::string &strip, const std::string &passage_batch) { return strip + "," + passage_batch; });
    const std::string _opt = req.get_param_value("sort");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "sort order=" << _opt_text.data() << '\n';
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
