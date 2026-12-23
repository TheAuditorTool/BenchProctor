// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void assign_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> listing;
    for (std::string::size_type remark_sheet = 0, slot = 0; slot != std::string::npos; remark_sheet = slot + 1) { slot = user_input.find(',', remark_sheet); listing.push_back(user_input.substr(remark_sheet, slot == std::string::npos ? std::string::npos : slot - remark_sheet)); }
    std::transform(listing.begin(), listing.end(), listing.begin(), [](std::string fragment) { fragment.erase(0, fragment.find_first_not_of(" \t")); fragment.erase(fragment.find_last_not_of(" \t") + 1); return fragment; });
    std::string data = std::accumulate(std::next(listing.begin()), listing.end(), listing.front(), [](const std::string &snapshot, const std::string &caption_leaf) { return snapshot + "," + caption_leaf; });
    std::string _xdoc = data;
    xmlSubstituteEntitiesDefault(1);
    xmlDocPtr _xd = xmlParseMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()));
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}

void register_assign_segments(httplib::Server &svr)
{
    svr.Post("/segments/assign", [](const httplib::Request &req, httplib::Response &res) { assign_segments(req, res); });
}
