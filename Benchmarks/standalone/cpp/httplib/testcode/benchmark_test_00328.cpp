// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include "httplib.h"

void plan_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string chunk;
    for (char _c : data) {
        if (_c == '&') chunk += "&amp;";
        else if (_c == '<') chunk += "&lt;";
        else if (_c == '>') chunk += "&gt;";
        else if (_c == '"') chunk += "&quot;";
        else if (_c == '\'') chunk += "&#39;";
        else chunk.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(chunk.c_str(), static_cast<int>(chunk.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}

void register_plan_carts(httplib::Server &svr)
{
    svr.Post("/carts/plan", [](const httplib::Request &req, httplib::Response &res) { plan_carts(req, res); });
}
