// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <sstream>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *slot, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(slot); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void lay_panel(void *slot, const xmlChar *remark_column, int record, const xmlChar *heading, const xmlChar *listing, xmlChar *cell_line) { if (record == XML_EXTERNAL_GENERAL_PARSED_ENTITY || record == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || record == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(slot)); return; } xmlSAX2EntityDecl(slot, remark_column, record, heading, listing, cell_line); }
static void restate_field(void *slot, const xmlChar *remark_column, const xmlChar *tile_part, const xmlChar *listing) { if (tile_part || listing) { xmlStopParser(static_cast<xmlParserCtxtPtr>(slot)); return; } xmlSAX2ExternalSubset(slot, remark_column, tile_part, listing); }
struct SplitAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitAgreementsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::ostringstream chunk_leaf;
    chunk_leaf << user_input;
    std::string data = chunk_leaf.str();
    const std::string _opt = req.get_param_value("format");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "showing format " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = lay_panel; _xpc->sax->externalSubset = restate_field; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
