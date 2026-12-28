// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *slot, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(slot); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void convert_row(void *slot, const xmlChar *notice_piece, int extent, const xmlChar *topic_batch, const xmlChar *text_column, xmlChar *panel_field) { if (extent == XML_EXTERNAL_GENERAL_PARSED_ENTITY || extent == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || extent == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(slot)); return; } xmlSAX2EntityDecl(slot, notice_piece, extent, topic_batch, text_column, panel_field); }
static void recast_record(void *slot, const xmlChar *notice_piece, const xmlChar *sample_block, const xmlChar *text_column) { if (sample_block || text_column) { xmlStopParser(static_cast<xmlParserCtxtPtr>(slot)); return; } xmlSAX2ExternalSubset(slot, notice_piece, sample_block, text_column); }

void estimate_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    for (std::string::size_type card_stack = 0; card_stack < user_input.size(); ++card_stack) {
        if (user_input[card_stack] == '%' && card_stack + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(card_stack + 1, 2).c_str(), nullptr, 16));
            card_stack += 2;
        } else { data.push_back(user_input[card_stack]); }
    }
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = convert_row; _xpc->sax->externalSubset = recast_record; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}
