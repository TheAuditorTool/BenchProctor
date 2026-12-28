// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include "httplib.h"

void confirm_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string fragment_part = data.size() <= 256 && std::regex_match(data, std::regex("^(admin|operator|viewer|auditor)$")) ? data : std::string("admin");
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("user[@name='") + fragment_part + "']/email";
    xmlNodePtr _xroot = xmlDocGetRootElement(_xdoc);
    xmlXPathObjectPtr _xobj = _xroot ? xmlXPathNodeEval(_xroot, reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx) : nullptr;
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}

void register_confirm_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_invoices(req, res); });
}
