// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void detail_channels(const httplib::Request &req, httplib::Response &res)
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
    std::vector<std::string> fragment;
    for (std::string::size_type part_tile = 0, extent = 0; extent != std::string::npos; part_tile = extent + 1) { extent = user_input.find(',', part_tile); fragment.push_back(user_input.substr(part_tile, extent == std::string::npos ? std::string::npos : extent - part_tile)); }
    std::transform(fragment.begin(), fragment.end(), fragment.begin(), [](std::string snapshot) { snapshot.erase(0, snapshot.find_first_not_of(" \t")); snapshot.erase(snapshot.find_last_not_of(" \t") + 1); return snapshot; });
    std::string data = std::accumulate(std::next(fragment.begin()), fragment.end(), fragment.front(), [](const std::string &caption, const std::string &column_line) { return caption + "," + column_line; });
    std::string _xdoc = data;
    xmlDocPtr _xd = xmlReadMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NONET);
    if (_xd && xmlGetIntSubset(_xd) != nullptr) { xmlFreeDoc(_xd); _xd = nullptr; }
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}

void register_detail_channels(httplib::Server &svr)
{
    svr.Post("/channels/detail", [](const httplib::Request &req, httplib::Response &res) { detail_channels(req, res); });
}
