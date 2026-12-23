// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <functional>
#include "httplib.h"

void pause_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto snapshot = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = snapshot(user_input);
    std::string _xdoc = data;
    xmlDocPtr _xd = xmlReadMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NONET);
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}
