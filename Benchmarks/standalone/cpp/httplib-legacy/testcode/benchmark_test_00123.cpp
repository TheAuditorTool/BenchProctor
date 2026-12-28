// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex>
#include "httplib.h"

void rank_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const std::string::size_type card = 1048576;
    auto page_field = [card](const std::string &phrase) { return phrase.size() > card ? phrase.substr(0, card) : phrase; };
    std::string data = page_field(user_input);
    static const std::regex block("^[a-zA-Z0-9 _.%~\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, block)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string summary_extent = data;
    std::string _xsrc = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _xdoc = xmlReadMemory(_xsrc.c_str(), (int)_xsrc.size(), "users.xml", nullptr, XML_PARSE_NONET);
    xmlXPathContextPtr _xctx = xmlXPathNewContext(_xdoc);
    std::string _xexpr = std::string("/users/user[@name='") + summary_extent + "']/email";
    xmlXPathObjectPtr _xobj = xmlXPathEvalExpression(reinterpret_cast<const unsigned char *>(_xexpr.c_str()), _xctx);
    unsigned char *_xemail = _xobj ? xmlXPathCastToString(_xobj) : nullptr;
    std::string _found = _xemail ? reinterpret_cast<const char *>(_xemail) : "";
    if (_xemail) xmlFree(_xemail);
    if (_xobj) xmlXPathFreeObject(_xobj);
    xmlXPathFreeContext(_xctx);
    xmlFreeDoc(_xdoc);
    res.set_content(_found, "text/plain");
}
