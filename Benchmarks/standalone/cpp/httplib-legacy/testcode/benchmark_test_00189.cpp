// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xmlreader.h>
#include "httplib.h"

void tally_addresses(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "sort order=" << reinterpret_cast<const char *>(_opt_mode) << '\n';
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string snapshot = "\"value\":\"";
    const std::string::size_type entry_part = user_input.find(snapshot);
    if (!user_input.empty() && user_input[0] == '{' && entry_part != std::string::npos) {
        data.clear();
        for (std::string::size_type element = entry_part + snapshot.size(); element < user_input.size() && user_input[element] != '"'; ++element) {
            char fragment = user_input[element];
            if (fragment == '\\' && element + 1 < user_input.size()) {
                fragment = user_input[++element];
                fragment = fragment == 'n' ? '\n' : fragment == 't' ? '\t' : fragment == 'r' ? '\r' : fragment;
            }
            data.push_back(fragment);
        }
    }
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
