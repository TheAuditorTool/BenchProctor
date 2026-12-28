// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <stdexcept>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *fragment, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(fragment); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void rework_row(void *fragment, const xmlChar *paragraph_stack, int summary, const xmlChar *subject, const xmlChar *snapshot, xmlChar *posting_tile) { if (summary == XML_EXTERNAL_GENERAL_PARSED_ENTITY || summary == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || summary == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(fragment)); return; } xmlSAX2EntityDecl(fragment, paragraph_stack, summary, subject, snapshot, posting_tile); }
static void collect_row(void *fragment, const xmlChar *paragraph_stack, const xmlChar *record_piece, const xmlChar *snapshot) { if (record_piece || snapshot) { xmlStopParser(static_cast<xmlParserCtxtPtr>(fragment)); return; } xmlSAX2ExternalSubset(fragment, paragraph_stack, record_piece, snapshot); }

void estimate_payments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = rework_row; _xpc->sax->externalSubset = collect_row; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
