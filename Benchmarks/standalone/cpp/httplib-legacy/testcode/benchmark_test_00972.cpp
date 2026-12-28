// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include "httplib.h"

void submit_prescriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string fragment = "\"value\":\"";
    const std::string::size_type quote_group = user_input.find(fragment);
    if (!user_input.empty() && user_input[0] == '{' && quote_group != std::string::npos) {
        data.clear();
        for (std::string::size_type section = quote_group + fragment.size(); section < user_input.size() && user_input[section] != '"'; ++section) {
            char snapshot = user_input[section];
            if (snapshot == '\\' && section + 1 < user_input.size()) {
                snapshot = user_input[++section];
                snapshot = snapshot == 'n' ? '\n' : snapshot == 't' ? '\t' : snapshot == 'r' ? '\r' : snapshot;
            }
            data.push_back(snapshot);
        }
    }
    const std::string _opt = req.get_header_value("X-Client-Id");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "showing client " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_submit_prescriptions(httplib::Server &svr)
{
    svr.Post("/prescriptions/submit", [](const httplib::Request &req, httplib::Response &res) { submit_prescriptions(req, res); });
}
