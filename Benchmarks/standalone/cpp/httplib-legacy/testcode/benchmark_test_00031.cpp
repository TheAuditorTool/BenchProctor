// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include "httplib.h"

void review_allocations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string _xdoc = user_input;
    xmlSubstituteEntitiesDefault(0);
    xmlDocPtr _xd = xmlParseMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()));
    if (_xd && xmlGetIntSubset(_xd) != nullptr) { xmlFreeDoc(_xd); _xd = nullptr; }
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}

void register_review_allocations(httplib::Server &svr)
{
    svr.Post("/allocations/review", [](const httplib::Request &req, httplib::Response &res) { review_allocations(req, res); });
}
