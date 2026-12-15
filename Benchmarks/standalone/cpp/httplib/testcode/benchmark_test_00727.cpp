// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include "httplib.h"

struct HoldShipmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldShipmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string _xdoc = user_input;
    xmlDocPtr _xd = xmlReadMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NONET);
    if (_xd && xmlGetIntSubset(_xd) != nullptr) { xmlFreeDoc(_xd); _xd = nullptr; }
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}
