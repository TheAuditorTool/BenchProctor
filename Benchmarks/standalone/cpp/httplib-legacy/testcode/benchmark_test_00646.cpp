// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include "httplib.h"

void finalize_vehicles(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    static const std::regex detail("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, detail) ? _opt : std::string("default");
    std::cout << "locale: " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("X-Forwarded-For");
    const int portion_stack = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(portion_stack > 0 ? static_cast<std::string::size_type>(portion_stack) : 0, '\0');
    if (portion_stack > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string sentence_extent = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    xmlDocPtr _fdoc = htmlReadMemory(sentence_extent.c_str(), static_cast<int>(sentence_extent.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
