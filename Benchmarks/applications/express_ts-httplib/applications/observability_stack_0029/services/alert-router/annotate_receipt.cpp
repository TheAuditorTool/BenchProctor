// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("Referer");
    std::string gauge = tagline;
    gauge.erase(std::remove(gauge.begin(), gauge.end(), '\0'), gauge.end());
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string cohort = gauge.size() <= 256 && std::regex_match(gauge, _re) ? gauge : std::string("default");
    xmlDocPtr _fdoc = htmlReadMemory(cohort.c_str(), static_cast<int>(cohort.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
