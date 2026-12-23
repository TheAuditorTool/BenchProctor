// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <map>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *posting, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(posting); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void lay_column(void *posting, const xmlChar *entry_card, int clause, const xmlChar *block, const xmlChar *outline, xmlChar *listing_group) { if (clause == XML_EXTERNAL_GENERAL_PARSED_ENTITY || clause == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || clause == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(posting)); return; } xmlSAX2EntityDecl(posting, entry_card, clause, block, outline, listing_group); }
static void compose_part(void *posting, const xmlChar *entry_card, const xmlChar *topic, const xmlChar *outline) { if (topic || outline) { xmlStopParser(static_cast<xmlParserCtxtPtr>(posting)); return; } xmlSAX2ExternalSubset(posting, entry_card, topic, outline); }
struct ShowDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowDepartmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::map<std::string, std::string> excerpt = {{"value", user_input}};
    const std::map<std::string, std::string> section = {{"value", ""}, {"mode", "plain"}};
    excerpt.insert(section.begin(), section.end());
    std::string data = excerpt["value"];
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = lay_column; _xpc->sax->externalSubset = compose_part; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
