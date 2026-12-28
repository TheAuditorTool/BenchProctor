// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <functional>
#include <regex>
#include "httplib.h"

struct UpdateRostersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UpdateRostersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    auto note = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = note(user_input);
    const std::string _opt = req.get_param_value("sort");
    static const std::regex item_batch("^[a-zA-Z0-9 _.%~\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, item_batch)) std::cout << "showing sort order " << _opt << std::endl;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + data + "']/email";
    xmlXPathObjectPtr _xobj = xmlXPathEval(reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}
