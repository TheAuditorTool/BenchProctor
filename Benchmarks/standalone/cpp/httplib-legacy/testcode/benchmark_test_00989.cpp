// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void cancel_promotions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::vector<std::string> section_row;
    for (std::string::size_type draft = 0, passage = 0; passage != std::string::npos; draft = passage + 1) { passage = user_input.find(',', draft); section_row.push_back(user_input.substr(draft, passage == std::string::npos ? std::string::npos : passage - draft)); }
    std::transform(section_row.begin(), section_row.end(), section_row.begin(), [](std::string column) { column.erase(0, column.find_first_not_of(" \t")); column.erase(column.find_last_not_of(" \t") + 1); return column; });
    std::string data = std::accumulate(std::next(section_row.begin()), section_row.end(), section_row.front(), [](const std::string &sample_group, const std::string &_b) { return sample_group + "," + _b; });
    std::string::size_type _start = 0;
    while (_start <= data.size()) {
        std::string::size_type _end = data.find(',', _start);
        if (_end == std::string::npos) _end = data.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, data.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] != '\0') { std::cout << _item << std::endl; delete[] _item; }
    }
    res.set_content("ok", "text/plain");
}
