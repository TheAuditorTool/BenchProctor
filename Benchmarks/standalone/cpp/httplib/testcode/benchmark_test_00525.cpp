// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <map>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *posting, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(posting); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }

void finalize_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::map<std::string, std::string> caption_extent = {{"value", user_input}};
    const std::map<std::string, std::string> topic = {{"value", ""}, {"mode", "plain"}};
    caption_extent.insert(topic.begin(), topic.end());
    std::string data = caption_extent["value"];
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_finalize_itineraries(httplib::Server &svr)
{
    svr.Post("/itineraries/finalize", [](const httplib::Request &req, httplib::Response &res) { finalize_itineraries(req, res); });
}
