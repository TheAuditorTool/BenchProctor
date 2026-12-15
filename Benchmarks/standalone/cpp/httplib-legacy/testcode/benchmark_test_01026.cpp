// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include "httplib.h"

void price_collections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string _xdoc = user_input;
    xmlSubstituteEntitiesDefault(0);
    xmlDocPtr _xd = xmlParseMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()));
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}

void register_price_collections(httplib::Server &svr)
{
    svr.Post("/collections/price", [](const httplib::Request &req, httplib::Response &res) { price_collections(req, res); });
}
