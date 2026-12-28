// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <functional>
#include "httplib.h"

void reconcile_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    auto subject = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = subject(user_input);
    std::string _xdoc = data;
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    xmlDocPtr _xd = xmlCtxtReadMemory(_xpc, _xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_reconcile_reservations(httplib::Server &svr)
{
    svr.Post("/reservations/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_reservations(req, res); });
}
