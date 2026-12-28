// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xmlreader.h>
#include <map>
#include "httplib.h"

struct ReopenLoansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenLoansHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "showing format " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.body;
    const std::map<std::string, std::string> portion = {{"value", user_input}};
    const auto column_sheet = portion.find("value");
    std::string data = column_sheet != portion.end() ? column_sheet->second : std::string();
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
