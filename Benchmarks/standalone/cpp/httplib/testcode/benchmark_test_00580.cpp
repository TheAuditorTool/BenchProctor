// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include "httplib.h"

struct LogbookField { std::string chunk; };

void list_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    LogbookField text_stack{user_input};
    std::string data = text_stack.chunk;
    const std::string _opt = req.get_header_value("Accept-Language");
    static const std::regex row("^[a-zA-Z0-9 _.%~\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, row) ? _opt : std::string("default");
    std::cout << "showing locale " << _opt_kept << std::endl;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("user[@name='") + data + "']/email";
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
