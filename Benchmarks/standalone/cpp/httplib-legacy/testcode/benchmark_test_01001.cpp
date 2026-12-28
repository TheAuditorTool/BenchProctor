// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include "httplib.h"

struct ReviewReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewReceiptsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string _xdoc = user_input;
    xmlSubstituteEntitiesDefault(1);
    xmlDocPtr _xd = xmlParseMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()));
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}
