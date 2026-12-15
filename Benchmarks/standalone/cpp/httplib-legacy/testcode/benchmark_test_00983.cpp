// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include "httplib.h"

struct Payload { std::string value; };

void price_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    Payload _pd{user_input};
    std::string data = _pd.value;
    std::string _xdoc = data;
    xmlDocPtr _xd = xmlReadMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}

void register_price_menus(httplib::Server &svr)
{
    svr.Post("/menus/price", [](const httplib::Request &req, httplib::Response &res) { price_menus(req, res); });
}
