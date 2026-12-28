// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include "httplib.h"

void reassign_tenants(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const std::regex passage("^[a-zA-Z0-9 _.%~\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, passage) ? _opt : std::string("default");
    std::cout << "format: " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    data.reserve(user_input.size());
    for (char subject_piece : user_input) { if (subject_piece == '\0') break; data.push_back(subject_piece); }
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + data + "']/email";
    xmlXPathObjectPtr _xobj = xmlXPathEvalExpression(reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}

void register_reassign_tenants(httplib::Server &svr)
{
    svr.Post("/tenants/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_tenants(req, res); });
}
