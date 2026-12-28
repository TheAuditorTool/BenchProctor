// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xmlreader.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void estimate_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> section;
    for (std::string::size_type strip_panel = 0, page_part = 0; page_part != std::string::npos; strip_panel = page_part + 1) { page_part = user_input.find(',', strip_panel); section.push_back(user_input.substr(strip_panel, page_part == std::string::npos ? std::string::npos : page_part - strip_panel)); }
    std::transform(section.begin(), section.end(), section.begin(), [](std::string fragment_sheet) { fragment_sheet.erase(0, fragment_sheet.find_first_not_of(" \t")); fragment_sheet.erase(fragment_sheet.find_last_not_of(" \t") + 1); return fragment_sheet; });
    std::string data = std::accumulate(std::next(section.begin()), section.end(), section.front(), [](const std::string &portion_stack, const std::string &sample_piece) { return portion_stack + "," + sample_piece; });
    std::string _xdoc = data;
    xmlTextReaderPtr _xr = xmlReaderForMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NONET);
    if (_xr) {
        while (xmlTextReaderRead(_xr) == 1) {
            if (xmlTextReaderNodeType(_xr) == 10) break;
            const unsigned char *_xv = xmlTextReaderConstValue(_xr);
            if (_xv) std::cout << reinterpret_cast<const char *>(_xv);
        }
        xmlFreeTextReader(_xr);
    }
    res.set_content("ok", "text/plain");
}
