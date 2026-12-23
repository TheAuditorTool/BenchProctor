// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *listing, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(listing); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void combine_block(void *listing, const xmlChar *entry_lot, int caption, const xmlChar *slot, const xmlChar *extent, xmlChar *sample_line) { if (caption == XML_EXTERNAL_GENERAL_PARSED_ENTITY || caption == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || caption == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(listing)); return; } xmlSAX2EntityDecl(listing, entry_lot, caption, slot, extent, sample_line); }
static void collect_column(void *listing, const xmlChar *entry_lot, const xmlChar *fragment, const xmlChar *extent) { if (fragment || extent) { xmlStopParser(static_cast<xmlParserCtxtPtr>(listing)); return; } xmlSAX2ExternalSubset(listing, entry_lot, fragment, extent); }

void settle_contracts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "locale: " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.body;
    std::string _xdoc = user_input;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = combine_block; _xpc->sax->externalSubset = collect_column; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
