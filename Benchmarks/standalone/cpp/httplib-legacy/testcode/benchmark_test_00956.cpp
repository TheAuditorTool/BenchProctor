// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include "httplib.h"

struct RosterCard { virtual std::string rework_row() const = 0; virtual ~RosterCard() = default; };
struct JournalGroup : RosterCard { std::string clause; explicit JournalGroup(const std::string &s) : clause(s) {} std::string rework_row() const override { return clause; } };

void review_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    JournalGroup remark_field(user_input);
    const RosterCard &section = remark_field;
    std::string data = section.rework_row();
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

void register_review_seasons(httplib::Server &svr)
{
    svr.Post("/seasons/review", [](const httplib::Request &req, httplib::Response &res) { review_seasons(req, res); });
}
