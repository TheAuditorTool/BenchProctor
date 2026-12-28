// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include "httplib.h"

struct AssignEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void AssignEnrollmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string _xdoc = data;
    xmlDocPtr _xd = xmlReadMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NONET);
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}
