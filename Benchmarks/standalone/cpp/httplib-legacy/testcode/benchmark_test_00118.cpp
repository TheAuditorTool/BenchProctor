// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *_ctx, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(_ctx); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }

void schedule_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string _xdoc = user_input;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NONET);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_schedule_warranties(httplib::Server &svr)
{
    svr.Post("/warranties/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_warranties(req, res); });
}
