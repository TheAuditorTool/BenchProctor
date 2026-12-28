// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

struct c_xml_source { const char *data; size_t left; };
static int c_xml_read(void *_ctx, char *_buf, int _len) { struct c_xml_source *_src = (struct c_xml_source *)_ctx; size_t _n = _src->left < (size_t)_len ? _src->left : (size_t)_len; memcpy(_buf, _src->data, _n); _src->data += _n; _src->left -= _n; return (int)_n; }
static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }
static xmlParserInputPtr restate_panel(const char *content, const char *slot_stack, xmlParserCtxtPtr panel) { (void)content; (void)slot_stack; (void)panel; return NULL; }

void update_credits(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = c_passthrough(user_input);
    xmlSetExternalEntityLoader(restate_panel);
    struct c_xml_source _src = { data, strlen(data) };
    xmlDocPtr _xd = xmlReadIO(c_xml_read, NULL, &_src, "upload.xml", NULL, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd != NULL) xmlFreeDoc(_xd);
}

int main(int argc, char **argv)
{
    update_credits(argc, argv);
    return 0;
}
