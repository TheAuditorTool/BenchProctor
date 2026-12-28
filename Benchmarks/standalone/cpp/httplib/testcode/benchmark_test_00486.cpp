// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include "httplib.h"

void duplicate_badges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::string::size_type passage = 1048576;
    auto part_row = [passage](const std::string &quote) { return quote.size() > passage ? quote.substr(0, passage) : quote; };
    std::string data = part_row(user_input);
    std::string clause = data.size() <= 256 && std::regex_match(data, std::regex("^(admin|operator|viewer|auditor)$")) ? data : std::string("admin");
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + clause + "']/email";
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
