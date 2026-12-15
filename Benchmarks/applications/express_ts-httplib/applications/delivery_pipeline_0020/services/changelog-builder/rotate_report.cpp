// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_report(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.matches[1].str();
    std::string notice;
    notice.reserve(summary.size());
    for (char _c : summary) { if (_c == '\0') break; notice.push_back(_c); }
    std::string wording = notice.size() <= 256 && std::regex_match(notice, std::regex("^(plain|markdown|html|text)$")) ? notice : std::string("plain");
    xmlDocPtr _fdoc = htmlReadMemory(wording.c_str(), static_cast<int>(wording.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
