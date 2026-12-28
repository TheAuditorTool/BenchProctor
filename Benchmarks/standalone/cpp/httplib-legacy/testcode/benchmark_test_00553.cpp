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

void assign_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> fragment;
    for (std::string::size_type detail_page = 0, summary = 0; summary != std::string::npos; detail_page = summary + 1) { summary = user_input.find(',', detail_page); fragment.push_back(user_input.substr(detail_page, summary == std::string::npos ? std::string::npos : summary - detail_page)); }
    std::transform(fragment.begin(), fragment.end(), fragment.begin(), [](std::string piece) { piece.erase(0, piece.find_first_not_of(" \t")); piece.erase(piece.find_last_not_of(" \t") + 1); return piece; });
    std::string data = std::accumulate(std::next(fragment.begin()), fragment.end(), fragment.front(), [](const std::string &subject, const std::string &subject_lot) { return subject + "," + subject_lot; });
    std::string _xdoc = data;
    xmlTextReaderPtr _xr = xmlReaderForMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xr) {
        while (xmlTextReaderRead(_xr) == 1) {
            const unsigned char *_xv = xmlTextReaderConstValue(_xr);
            if (_xv) std::cout << reinterpret_cast<const char *>(_xv);
        }
        xmlFreeTextReader(_xr);
    }
    res.set_content("ok", "text/plain");
}
