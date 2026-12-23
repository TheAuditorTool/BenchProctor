// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void plan_facilities(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "client: " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.body;
    std::vector<std::string> listing;
    for (std::string::size_type detail_leaf = 0, extent = 0; extent != std::string::npos; detail_leaf = extent + 1) { extent = user_input.find(',', detail_leaf); listing.push_back(user_input.substr(detail_leaf, extent == std::string::npos ? std::string::npos : extent - detail_leaf)); }
    std::transform(listing.begin(), listing.end(), listing.begin(), [](std::string slot) { slot.erase(0, slot.find_first_not_of(" \t")); slot.erase(slot.find_last_not_of(" \t") + 1); return slot; });
    std::string data = std::accumulate(std::next(listing.begin()), listing.end(), listing.front(), [](const std::string &heading, const std::string &fragment_sheet) { return heading + "," + fragment_sheet; });
    std::string _xdoc = data;
    xmlDocPtr _xd = xmlReadMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}
