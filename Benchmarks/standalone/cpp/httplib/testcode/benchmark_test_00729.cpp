// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include "httplib.h"

struct VolumeGroup { virtual std::string compose_piece() const = 0; virtual ~VolumeGroup() = default; };
struct LogbookEntry : VolumeGroup { std::string notice; explicit LogbookEntry(const std::string &s) : notice(s) {} std::string compose_piece() const override { return notice; } };

void settle_stores(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    LogbookEntry section_page(user_input);
    const VolumeGroup &quote = section_page;
    std::string data = quote.compose_piece();
    static const std::regex sample_page("^[a-zA-Z0-9 _.%~\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, sample_page)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string heading_piece = data;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + heading_piece + "']/email";
    xmlXPathObjectPtr _xobj = xmlXPathEvalExpression(reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}

void register_settle_stores(httplib::Server &svr)
{
    svr.Post("/stores/settle", [](const httplib::Request &req, httplib::Response &res) { settle_stores(req, res); });
}
