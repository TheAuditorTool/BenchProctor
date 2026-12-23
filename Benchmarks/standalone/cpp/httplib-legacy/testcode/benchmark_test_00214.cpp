// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include <map>
#include "httplib.h"

void transfer_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> card = {{"value", user_input}};
    const auto strip_page = card.find("value");
    std::string data = strip_page != card.end() ? strip_page->second : std::string();
    static const std::regex strip("^[a-zA-Z0-9 _.%~\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, strip)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string section = data;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + section + "']/email";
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
