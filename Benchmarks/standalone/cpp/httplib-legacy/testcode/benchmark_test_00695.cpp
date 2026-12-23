// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void track_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> extent;
    for (std::string::size_type card_strip = 0, slot = 0; slot != std::string::npos; card_strip = slot + 1) { slot = user_input.find(',', card_strip); extent.push_back(user_input.substr(card_strip, slot == std::string::npos ? std::string::npos : slot - card_strip)); }
    std::transform(extent.begin(), extent.end(), extent.begin(), [](std::string caption) { caption.erase(0, caption.find_first_not_of(" \t")); caption.erase(caption.find_last_not_of(" \t") + 1); return caption; });
    std::string data = std::accumulate(std::next(extent.begin()), extent.end(), extent.front(), [](const std::string &listing, const std::string &fragment_sheet) { return listing + "," + fragment_sheet; });
    std::string _xdoc = data;
    xmlSubstituteEntitiesDefault(0);
    xmlDocPtr _xd = xmlParseMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()));
    if (_xd && xmlGetIntSubset(_xd) != nullptr) { xmlFreeDoc(_xd); _xd = nullptr; }
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}

void register_track_proposals(httplib::Server &svr)
{
    svr.Post("/proposals/track", [](const httplib::Request &req, httplib::Response &res) { track_proposals(req, res); });
}
