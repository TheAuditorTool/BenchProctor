// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct TrackDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TrackDeliveriesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::vector<std::string> field_lot;
    for (std::string::size_type listing = 0, passage = 0; passage != std::string::npos; listing = passage + 1) { passage = user_input.find(',', listing); field_lot.push_back(user_input.substr(listing, passage == std::string::npos ? std::string::npos : passage - listing)); }
    std::transform(field_lot.begin(), field_lot.end(), field_lot.begin(), [](std::string draft) { draft.erase(0, draft.find_first_not_of(" \t")); draft.erase(draft.find_last_not_of(" \t") + 1); return draft; });
    std::string data = std::accumulate(std::next(field_lot.begin()), field_lot.end(), field_lot.front(), [](const std::string &piece_part, const std::string &_b) { return piece_part + "," + _b; });
    std::string::size_type _start = 0;
    while (_start <= data.size()) {
        std::string::size_type _end = data.find(',', _start);
        if (_end == std::string::npos) _end = data.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, data.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        do {
            if (_item[0] == '\0') break;
            std::cout << _item << std::endl;
        } while (0);
        delete[] _item;
    }
    res.set_content("ok", "text/plain");
}
