// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include <functional>
#include "httplib.h"

struct ReviewBidsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewBidsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    auto segment = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = segment(user_input);
    const std::string _opt = req.get_param_value("sort");
    static const std::regex title_record("^[a-zA-Z0-9 _.%~\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, title_record)) std::cout << "showing sort order " << _opt << std::endl;
    std::string clause = data.size() <= 256 && std::regex_match(data, std::regex("^(admin|operator|viewer|auditor)$")) ? data : std::string("admin");
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + clause + "']/email";
    xmlXPathObjectPtr _xobj = xmlXPathEval(reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}
