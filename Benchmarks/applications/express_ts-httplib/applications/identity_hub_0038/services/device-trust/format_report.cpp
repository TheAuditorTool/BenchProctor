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

void format_report(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("Referer");
    std::string persona = tagline;
    persona.erase(persona.begin(), std::find_if(persona.begin(), persona.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string passage = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    xmlDocPtr _fdoc = htmlReadMemory(passage.c_str(), static_cast<int>(passage.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
