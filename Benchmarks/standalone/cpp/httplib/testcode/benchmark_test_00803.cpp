// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include "httplib.h"

void price_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int passage = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(passage > 0 ? static_cast<std::string::size_type>(passage) : 0, '\0');
    if (passage > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex _re("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$");
    std::string passage_sheet = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + passage_sheet + "']/email";
    xmlXPathObjectPtr _xobj = xmlXPathEval(reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}

void register_price_milestones(httplib::Server &svr)
{
    svr.Post("/milestones/price", [](const httplib::Request &req, httplib::Response &res) { price_milestones(req, res); });
}
