// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include "httplib.h"

struct Payload { std::string value; };

void tally_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    Payload _pd{user_input};
    std::string data = _pd.value;
    std::string _xdoc = data;
    xmlSubstituteEntitiesDefault(0);
    xmlDocPtr _xd = xmlParseMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()));
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}

void register_tally_purchases(httplib::Server &svr)
{
    svr.Post("/purchases/tally", [](const httplib::Request &req, httplib::Response &res) { tally_purchases(req, res); });
}
