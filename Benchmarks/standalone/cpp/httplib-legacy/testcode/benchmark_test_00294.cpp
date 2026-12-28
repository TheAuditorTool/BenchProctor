// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include "httplib.h"

void schedule_venues(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const std::regex _opt_re("^[a-zA-Z0-9 _.%~\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, _opt_re) ? _opt : std::string("default");
    std::cout << "format=" << _opt_kept << '\n';
    std::string user_input = req.get_header_value("User-Agent");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex card("^[a-zA-Z0-9 _.%~\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, card)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string item_line = data;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("user[@name='") + item_line + "']/email";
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
