// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void create_workorders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> remark_lot;
    for (std::string::size_type fragment_column = 0, content_column = 0; content_column != std::string::npos; fragment_column = content_column + 1) { content_column = user_input.find(',', fragment_column); remark_lot.push_back(user_input.substr(fragment_column, content_column == std::string::npos ? std::string::npos : content_column - fragment_column)); }
    std::transform(remark_lot.begin(), remark_lot.end(), remark_lot.begin(), [](std::string sample_unit) { sample_unit.erase(0, sample_unit.find_first_not_of(" \t")); sample_unit.erase(sample_unit.find_last_not_of(" \t") + 1); return sample_unit; });
    std::string data = std::accumulate(std::next(remark_lot.begin()), remark_lot.end(), remark_lot.front(), [](const std::string &tile_strip, const std::string &subject_piece) { return tile_strip + "," + subject_piece; });
    const std::string _opt = req.get_param_value("lang");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "showing locale " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    xmlSubstituteEntitiesDefault(0);
    xmlDocPtr _xd = xmlParseMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()));
    if (_xd && xmlGetIntSubset(_xd) != nullptr) { xmlFreeDoc(_xd); _xd = nullptr; }
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}

void register_create_workorders(httplib::Server &svr)
{
    svr.Post("/workorders/create", [](const httplib::Request &req, httplib::Response &res) { create_workorders(req, res); });
}
