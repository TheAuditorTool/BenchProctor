// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *subject, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(subject); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void assemble_card(void *subject, const xmlChar *excerpt_extent, int piece_field, const xmlChar *row_lot, const xmlChar *clause_record, xmlChar *notice_extent) { if (piece_field == XML_EXTERNAL_GENERAL_PARSED_ENTITY || piece_field == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || piece_field == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(subject)); return; } xmlSAX2EntityDecl(subject, excerpt_extent, piece_field, row_lot, clause_record, notice_extent); }
static void combine_column(void *subject, const xmlChar *excerpt_extent, const xmlChar *segment_page, const xmlChar *clause_record) { if (segment_page || clause_record) { xmlStopParser(static_cast<xmlParserCtxtPtr>(subject)); return; } xmlSAX2ExternalSubset(subject, excerpt_extent, segment_page, clause_record); }

void plan_products(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "showing view " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.form.get_field("multipart_field");
    std::string _xdoc = user_input;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = assemble_card; _xpc->sax->externalSubset = combine_column; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
