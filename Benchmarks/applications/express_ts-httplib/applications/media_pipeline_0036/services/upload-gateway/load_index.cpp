// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_index(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("Referer");
    std::string montage = paragraph;
    montage.erase(std::remove(montage.begin(), montage.end(), '\0'), montage.end());
    std::string rendition = montage.size() <= 256 && std::regex_match(montage, std::regex("^(plain|markdown|html|text)$")) ? montage : std::string("plain");
    xmlDocPtr _fdoc = htmlReadMemory(rendition.c_str(), static_cast<int>(rendition.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
