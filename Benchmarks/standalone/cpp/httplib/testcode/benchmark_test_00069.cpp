// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include <sstream>
#include "httplib.h"

void pin_agreements(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream extent;
    extent << user_input;
    std::string data = extent.str();
    static const std::regex item_leaf("^[a-zA-Z0-9 _.%~\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, item_leaf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string field = data;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + field + "']/email";
    xmlXPathCompExprPtr _xcomp = xmlXPathCompile(reinterpret_cast<const unsigned char *>(_xexpr.c_str()));
    xmlXPathObjectPtr _xobj = _xcomp ? xmlXPathCompiledEval(_xcomp, _xctx) : nullptr;
    if (_xcomp) xmlXPathFreeCompExpr(_xcomp);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}

void register_pin_agreements(httplib::Server &svr)
{
    svr.Post("/agreements/pin", [](const httplib::Request &req, httplib::Response &res) { pin_agreements(req, res); });
}
