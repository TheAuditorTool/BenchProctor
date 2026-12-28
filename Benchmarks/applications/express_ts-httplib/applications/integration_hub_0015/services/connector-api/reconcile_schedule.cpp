// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("field");
    std::string handshake;
    for (std::string::size_type _i = 0; _i < note.size(); ++_i) {
        if (note[_i] == '%' && _i + 2 < note.size()) {
            handshake.push_back((char)std::strtol(note.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { handshake.push_back(note[_i]); }
    }
    std::string excerpt = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(plain|markdown|html|text)$")) ? handshake : std::string("plain");
    xmlDocPtr _fdoc = htmlReadMemory(excerpt.c_str(), static_cast<int>(excerpt.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
