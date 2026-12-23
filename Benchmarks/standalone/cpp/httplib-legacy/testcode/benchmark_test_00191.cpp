// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include "httplib.h"

struct TallyFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyFacilitiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string::size_type column = user_input.size();
    while (column > 0 && (user_input[column - 1] == ' ' || user_input[column - 1] == '\t')) --column;
    std::string data = user_input.substr(0, column);
    static const std::regex remark_strip("^[a-zA-Z0-9 _.%~\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, remark_strip)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string card = data;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("user[@name='") + card + "']/email";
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
