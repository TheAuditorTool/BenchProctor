// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.body;
    std::string disbursement;
    disbursement.reserve(headline.size());
    for (char _c : headline) { if (_c == '\0') break; disbursement.push_back(_c); }
    std::string ledger = disbursement.size() <= 256 && std::regex_match(disbursement, std::regex("^(plain|markdown|html|text)$")) ? disbursement : std::string("plain");
    xmlDocPtr _fdoc = htmlReadMemory(ledger.c_str(), static_cast<int>(ledger.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
