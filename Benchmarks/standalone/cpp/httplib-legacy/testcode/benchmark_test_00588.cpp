// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <map>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *listing, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(listing); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void present_batch(void *listing, const xmlChar *cell_piece, int caption, const xmlChar *heading, const xmlChar *snapshot, xmlChar *summary_sheet) { if (caption == XML_EXTERNAL_GENERAL_PARSED_ENTITY || caption == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || caption == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(listing)); return; } xmlSAX2EntityDecl(listing, cell_piece, caption, heading, snapshot, summary_sheet); }
static void combine_part(void *listing, const xmlChar *cell_piece, const xmlChar *fragment, const xmlChar *snapshot) { if (fragment || snapshot) { xmlStopParser(static_cast<xmlParserCtxtPtr>(listing)); return; } xmlSAX2ExternalSubset(listing, cell_piece, fragment, snapshot); }

void unlock_receipts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = present_batch; _xpc->sax->externalSubset = combine_part; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_unlock_receipts(httplib::Server &svr)
{
    svr.Post("/receipts/unlock", [](const httplib::Request &req, httplib::Response &res) { unlock_receipts(req, res); });
}
