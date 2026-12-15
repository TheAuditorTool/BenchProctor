// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *_ctx, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(_ctx); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void cpp_refuse_entity_decl(void *_ctx, const xmlChar *_name, int _type, const xmlChar *_public, const xmlChar *_system, xmlChar *_content) { if (_type == XML_EXTERNAL_GENERAL_PARSED_ENTITY || _type == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || _type == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(_ctx)); return; } xmlSAX2EntityDecl(_ctx, _name, _type, _public, _system, _content); }
static void cpp_refuse_dtd_subset(void *_ctx, const xmlChar *_name, const xmlChar *_external, const xmlChar *_system) { if (_external || _system) { xmlStopParser(static_cast<xmlParserCtxtPtr>(_ctx)); return; } xmlSAX2ExternalSubset(_ctx, _name, _external, _system); }
struct RescheduleRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleRewardsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = cpp_refuse_entity_decl; _xpc->sax->externalSubset = cpp_refuse_dtd_subset; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
