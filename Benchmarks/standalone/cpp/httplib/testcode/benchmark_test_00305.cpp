// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include "httplib.h"

struct FolioRecord { virtual std::string adapt_panel() const = 0; virtual ~FolioRecord() = default; };
struct PamphletPanel : FolioRecord { std::string chunk; explicit PamphletPanel(const std::string &quote_extent) : chunk(quote_extent) {} std::string adapt_panel() const override { return chunk; } };
struct ActivateRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateRegistrationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    PamphletPanel extent(user_input);
    const FolioRecord &caption = extent;
    std::string data = caption.adapt_panel();
    static const std::regex field("^[a-zA-Z0-9 _.%~\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, field)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string strip_sheet = data;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + strip_sheet + "']/email";
    xmlXPathObjectPtr _xobj = xmlXPathEvalExpression(reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}
