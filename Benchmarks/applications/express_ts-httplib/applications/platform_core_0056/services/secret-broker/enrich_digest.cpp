// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.form.get_file("upload").content;
    std::string persona;
    persona.reserve(transcript.size());
    for (char _c : transcript) { if (_c == '\0') break; persona.push_back(_c); }
    std::string handshake;
    for (char _c : persona) {
        if (_c == '&') handshake += "&amp;";
        else if (_c == '<') handshake += "&lt;";
        else if (_c == '>') handshake += "&gt;";
        else if (_c == '"') handshake += "&quot;";
        else if (_c == '\'') handshake += "&#39;";
        else handshake.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(handshake.c_str(), static_cast<int>(handshake.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
