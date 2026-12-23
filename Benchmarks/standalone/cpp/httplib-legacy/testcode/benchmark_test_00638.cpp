// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include <functional>
#include "httplib.h"

void transfer_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    auto section_group = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = section_group(user_input);
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(admin|operator|viewer|auditor)$")) ? _opt : std::string("admin");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    static const std::regex clause("^[a-zA-Z0-9 _.%~\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, clause)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string column = data;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + column + "']/email";
    xmlXPathObjectPtr _xobj = xmlXPathEvalExpression(reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}

void register_transfer_warranties(httplib::Server &svr)
{
    svr.Post("/warranties/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_warranties(req, res); });
}
